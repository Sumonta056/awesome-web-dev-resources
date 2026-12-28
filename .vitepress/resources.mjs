import { icon, iconForLink } from './icons.mjs'
import { topicForPath, topics } from './topics.mjs'

function html(Token, content) {
  const token = new Token('html_inline', '', 0)
  token.content = content
  return token
}

function host(url) {
  return new URL(url).hostname.replace(/^www\./, '')
}

function toResourceRow(Token, inline) {
  const [open, name, close, ...rest] = inline.children
  const url = open.attrGet('href')
  if (rest[0]?.type === 'text') rest[0].content = rest[0].content.replace(/^ - /, '')
  inline.children = [
    html(Token, `<span class="resource-icon">${iconForLink(url)}</span><span class="resource-body">`),
    open, name, close,
    html(Token, '<span class="resource-description">'),
    ...rest,
    html(Token, `</span></span><span class="resource-host">${host(url)}</span>`),
  ]
}

function toTipRow(Token, inline) {
  inline.children = [
    html(Token, `<span class="resource-icon">${icon('line:lightbulb')}</span><span class="resource-body"><span class="resource-description">`),
    ...inline.children,
    html(Token, '</span></span>'),
  ]
}

function styleLists(state) {
  const { tokens, Token } = state
  tokens.forEach((token, index) => {
    if (token.type !== 'bullet_list_open' || token.level !== 0) return
    const end = tokens.findIndex((other, at) => at > index && other.type === 'bullet_list_close' && other.level === 0)
    const items = tokens.slice(index, end).filter(({ type }) => type === 'inline')
    const isLink = ({ children }) =>
      children[0]?.type === 'link_open' && /^https?:/.test(children[0].attrGet('href')) && children[2]?.type === 'link_close'
    if (!items.some(isLink)) return
    token.attrJoin('class', 'resources')
    items.forEach((item) => (isLink(item) ? toResourceRow(Token, item) : toTipRow(Token, item)))
  })
}

function topicIndex(state) {
  const { tokens, Token } = state
  const start = tokens.findIndex(({ type }) => type === 'table_open')
  const end = tokens.findIndex(({ type }) => type === 'table_close')
  if (start < 0) return
  const cells = tokens.slice(start, end).filter(({ type }) => type === 'inline').map(({ content }) => content)
  const block = new Token('html_block', '', 0)
  block.content = `<ul class="topics">${topics
    .map(({ folder, name, icon: iconName, hue, links }) => {
      const row = cells.findIndex((cell) => cell.includes(`(${folder}/`))
      const description = row < 0 ? '' : state.md.utils.escapeHtml(cells[row + 1])
      return `<li style="--topic-hue:${hue}"><span class="resource-icon">${icon(iconName)}</span><span class="resource-body"><a href="./${folder}/">${name}</a><span class="resource-description">${description}</span></span><span class="resource-host">${links} links</span></li>`
    })
    .join('')}</ul>\n`
  tokens.splice(start, end - start + 1, block)
}

function dropParagraph(state, pattern) {
  const index = state.tokens.findIndex(({ type, content }) => type === 'inline' && pattern.test(content))
  if (index > 0) state.tokens.splice(index - 1, 3)
}

function linkReadmeToFolder(state) {
  for (const { children } of state.tokens) {
    for (const child of children ?? []) {
      const href = child.type === 'link_open' && child.attrGet('href')
      if (href && !/^https?:/.test(href)) child.attrSet('href', href.replace(/README\.md$/, ''))
    }
  }
}

export function resourceMarkdown(md) {
  md.core.ruler.push('resource-pages', (state) => {
    const path = state.env.relativePath
    const topic = topicForPath(path)
    if (topic) {
      dropParagraph(state, /^\[Back to contents\]/)
      styleLists(state)
      const title = state.tokens.find(({ type }, index) => type === 'inline' && state.tokens[index - 1].tag === 'h1')
      title?.children.unshift(html(state.Token, `<span class="title-icon">${icon(topic.icon)}</span>`))
    } else if (path === 'index.md') {
      dropParagraph(state, /^Read and search the list on the site/)
      topicIndex(state)
    }
    linkReadmeToFolder(state)
  })
}

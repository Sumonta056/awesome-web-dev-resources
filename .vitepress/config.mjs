import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const root = fileURLToPath(new URL('..', import.meta.url))
const repository = 'https://github.com/Sumonta056/awesome-web-dev-resources'

const topics = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
  .map((entry) => entry.name)
  .sort()
  .map((folder) => ({
    text: readFileSync(`${root}/${folder}/README.md`, 'utf8').match(/^# (.+)$/m)[1],
    link: `/${folder}/`,
  }))

function linkReadmeToFolder(md) {
  md.core.ruler.push('readme-to-folder', (state) => {
    for (const token of state.tokens) {
      for (const child of token.children ?? []) {
        const href = child.type === 'link_open' && child.attrGet('href')
        if (href && !/^https?:/.test(href)) {
          child.attrSet('href', href.replace(/README\.md$/, ''))
        }
      }
    }
  })
}

export default defineConfig({
  title: 'Awesome Web Dev Resources',
  description: 'A hand-picked list of tools, libraries, templates, articles and videos for web developers.',
  base: '/awesome-web-dev-resources/',
  cleanUrls: true,
  srcExclude: ['CLAUDE.md', 'draft.md', '.claude/**'],
  rewrites: {
    'README.md': 'index.md',
    ':folder/README.md': ':folder/index.md',
  },
  sitemap: { hostname: 'https://sumonta056.github.io/awesome-web-dev-resources/' },
  markdown: { config: linkReadmeToFolder },
  themeConfig: {
    search: { provider: 'local' },
    nav: [{ text: 'Contribute', link: '/CONTRIBUTING' }],
    sidebar: [
      { text: 'Topics', items: topics },
      { text: 'Contributing', link: '/CONTRIBUTING' },
    ],
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: repository }],
    editLink: { pattern: `${repository}/edit/main/:path`, text: 'Edit this page on GitHub' },
    footer: { message: 'Available under CC0 1.0.' },
  },
})

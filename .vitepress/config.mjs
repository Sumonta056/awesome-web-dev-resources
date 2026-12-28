import { defineConfig } from 'vitepress'
import { icon } from './icons.mjs'
import { resourceMarkdown } from './resources.mjs'
import { topicForPath, topics } from './topics.mjs'

const repository = 'https://github.com/Sumonta056/awesome-web-dev-resources'
const base = '/awesome-web-dev-resources/'

const sidebarText = (name, iconName, hue) =>
  `<span class="nav-topic" style="--topic-hue:${hue}">${icon(iconName)}${name}</span>`

export default defineConfig({
  title: 'Awesome Web Dev Resources',
  description: 'A hand-picked list of tools, libraries, templates, articles and videos for web developers.',
  base,
  cleanUrls: true,
  srcExclude: ['CLAUDE.md', 'draft.md', '.claude/**'],
  rewrites: {
    'README.md': 'index.md',
    ':folder/README.md': ':folder/index.md',
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['style', {}, topics.map(({ folder, hue }) => `.Layout.topic-${folder.slice(0, 2)}{--topic-hue:${hue}}`).join('')],
  ],
  sitemap: { hostname: 'https://sumonta056.github.io/awesome-web-dev-resources/' },
  markdown: { config: resourceMarkdown },
  transformPageData(page) {
    const topic = topicForPath(page.relativePath)
    if (topic) page.frontmatter.pageClass = `topic-page topic-${topic.folder.slice(0, 2)}`
    if (page.relativePath === 'index.md') {
      page.frontmatter.pageClass = 'home-page'
      page.frontmatter.aside = false
    }
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Web Dev Resources',
    search: { provider: 'local' },
    nav: [{ text: 'Contribute', link: '/CONTRIBUTING' }],
    sidebar: [
      {
        text: 'Topics',
        items: topics.map(({ folder, name, icon: iconName, hue }) => ({
          text: sidebarText(name, iconName, hue),
          link: `/${folder}/`,
        })),
      },
    ],
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: repository }],
    editLink: { pattern: `${repository}/edit/main/:path`, text: 'Edit this page on GitHub' },
    footer: { message: 'Available under CC0 1.0.' },
  },
})

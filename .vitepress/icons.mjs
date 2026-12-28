import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const sets = {
  brand: require('@iconify-json/simple-icons/icons.json'),
  line: require('@iconify-json/lucide/icons.json'),
}

export function icon(name) {
  const [set, id] = name.split(':')
  const data = sets[set].icons[id]
  if (!data) throw new Error(`Icon not found: ${name}`)
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">${data.body}</svg>`
}

export const topicStyle = {
  '01-starters-and-templates': { icon: 'line:rocket', hue: 45 },
  '02-css-and-tailwind': { icon: 'line:paintbrush', hue: 215 },
  '03-design-assets': { icon: 'line:palette', hue: 355 },
  '04-ui-libraries': { icon: 'line:component', hue: 145 },
  '05-animation': { icon: 'line:sparkles', hue: 95 },
  '06-react-nextjs-nuxt': { icon: 'line:atom', hue: 245 },
  '07-backend-and-deployment': { icon: 'line:server', hue: 175 },
  '08-performance-and-seo': { icon: 'line:gauge', hue: 125 },
  '09-git-editor-terminal': { icon: 'line:square-terminal', hue: 25 },
  '10-ai-notion-and-more': { icon: 'line:brain', hue: 300 },
  '11-troubleshooting': { icon: 'line:wrench', hue: 70 },
}

export const fallbackTopic = { icon: 'line:folder', hue: 215 }

const linkIcons = [
  [/youtu\.?be/, 'brand:youtube'],
  [/gist\.github\.com|powershell/, 'brand:powershell'],
  [/nextjs-boilerplate|tailnext|next-lens|next-view-transitions|nextjs-app|nextjs-web-apps|next-js-performance/, 'brand:nextdotjs'],
  [/nextra/, 'brand:nextra'],
  [/shadcn/, 'brand:shadcnui'],
  [/tailwind|hypercolor/, 'brand:tailwindcss'],
  [/flexboxlabs.*grid/, 'line:grid-3x3'],
  [/flexboxlabs/, 'line:columns-3'],
  [/gradien/, 'line:blend'],
  [/patterncraft/, 'line:grip'],
  [/webcode\.tools/, 'brand:css'],
  [/radix-ui/, 'brand:radixui'],
  [/daisyui/, 'brand:daisyui'],
  [/reactbits|reactcomponents|react-toastify|react-scan|frontendjoy|structure-for-react/, 'brand:react'],
  [/magicui/, 'line:wand-sparkles'],
  [/dotui|ui\.toast/, 'line:layout-template'],
  [/sweetalert2/, 'line:message-square-exclamation-point'],
  [/shiki/, 'line:code-xml'],
  [/swapy/, 'line:move'],
  [/nuxt/, 'brand:nuxt'],
  [/mongodb/, 'brand:mongodb'],
  [/mysql/, 'brand:mysql'],
  [/mockaroo|faker\.|fake-rest/, 'line:database'],
  [/bka\.sh|bkash/i, 'line:credit-card'],
  [/pagespeed/, 'brand:pagespeedinsights'],
  [/seo-checklist/, 'line:search-check'],
  [/npmjs\.com/, 'brand:npm'],
  [/gitignore/, 'brand:gitignoredotio'],
  [/git-commits|commit-message/, 'brand:git'],
  [/daily\.dev/, 'brand:dailydotdev'],
  [/linkedin/, 'brand:linkedin'],
  [/vscodethemes|fira-code/, 'line:type'],
  [/ohmyposh|jqlang|zoxide|fzf|ripgrep/, 'line:terminal'],
  [/notebooklm/, 'brand:notebooklm'],
  [/minimax/, 'brand:minimax'],
  [/llamaocr/, 'line:scan-text'],
  [/prompts\.chat/, 'line:message-square-text'],
  [/pinterest/, 'brand:pinterest'],
  [/notion|indify|apption|nodi\.so/, 'brand:notion'],
  [/howler|myinstants/, 'line:volume-2'],
  [/mail-signatures/, 'line:mail'],
  [/localsend|pairdrop/, 'line:share-2'],
  [/file-converter/, 'line:file-cog'],
  [/awesomeprivacy/, 'line:shield-check'],
  [/roadmap\.sh/, 'brand:roadmapdotsh'],
  [/free-programming-books/, 'line:book-open'],
  [/sindresorhus\/awesome/, 'brand:awesomelists'],
  [/undraw|storyset|pixels\.market|notioly/, 'line:image'],
  [/pngmaker|watermarkremover/, 'line:image-plus'],
  [/replicate\.com/, 'brand:replicate'],
  [/cool-gifs/i, 'line:film'],
  [/svgl|devicon|logo\.com/, 'line:shapes'],
  [/fonts\.google/, 'brand:googlefonts'],
  [/font/, 'line:type'],
  [/motion\.dev|cssanimation|partycles/, 'line:sparkles'],
  [/simpleparallax/, 'line:layers'],
  [/progressbar/, 'line:loader'],
  [/learn\.microsoft\.com/, 'line:monitor'],
  [/stackoverflow/, 'brand:stackoverflow'],
  [/geeksforgeeks/, 'brand:geeksforgeeks'],
  [/dev\.to/, 'brand:devdotto'],
  [/gitlab\.com/, 'brand:gitlab'],
  [/github\.com/, 'brand:github'],
  [/lucianonooijen|hanselman|hamidmosalla|thecampuscoders/, 'line:newspaper'],
]

export function iconForLink(url) {
  return icon(linkIcons.find(([pattern]) => pattern.test(url))?.[1] ?? 'line:globe')
}

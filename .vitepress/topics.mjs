import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { fallbackTopic, topicStyle } from './icons.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))

export const topics = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
  .map((entry) => entry.name)
  .sort()
  .map((folder) => {
    const source = readFileSync(`${root}/${folder}/README.md`, 'utf8')
    return {
      folder,
      name: source.match(/^# (.+)$/m)[1],
      links: source.match(/^- \[/gm)?.length ?? 0,
      ...(topicStyle[folder] ?? fallbackTopic),
    }
  })

export function topicForPath(path = '') {
  return topics.find(({ folder }) => path.startsWith(`${folder}/`))
}

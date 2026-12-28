import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const online = process.argv.includes('--online')
const tracking = /[?&](ref|si|pvs|rcm|fbclid|gclid|utm_\w+)=/
const entry = /^- \[[^\]]+\]\(https?:\/\/[^)\s]+\) - .+\.$/

const topics = readdirSync(root)
  .filter((name) => /^\d{2}-/.test(name))
  .map((name) => `${name}/README.md`)
const files = ['README.md', 'CONTRIBUTING.md', ...topics]

const normalize = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/[#].*$/, '').replace(/\/$/, '')
const problems = []
const seen = new Map()
const urls = []

for (const file of files) {
  readFileSync(join(root, file), 'utf8').split('\n').forEach((line, index) => {
    const where = `${file}:${index + 1}`
    if (topics.includes(file) && line.startsWith('- [') && !entry.test(line)) {
      problems.push(`${where} wrong format, use "- [Name](url) - Description."`)
    }
    for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (!/^https?:/.test(target)) {
        if (!existsSync(join(root, dirname(file), target))) problems.push(`${where} missing file ${target}`)
        continue
      }
      if (!topics.includes(file)) continue
      if (tracking.test(target)) problems.push(`${where} tracking code in ${target}`)
      const key = normalize(target)
      if (seen.has(key)) problems.push(`${where} duplicate of ${seen.get(key)}: ${target}`)
      else seen.set(key, where)
      urls.push({ where, target })
    }
  })
}

console.log(`${urls.length} links in ${topics.length} topic folders`)
problems.forEach((problem) => console.log(`ERROR ${problem}`))

async function status(url) {
  try {
    const response = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(10000),
    })
    await response.body?.cancel()
    return response.status
  } catch (error) {
    return error.cause?.code ?? error.name
  }
}

if (online) {
  const queue = [...urls]
  const worker = async () => {
    for (let link = queue.shift(); link; link = queue.shift()) {
      const result = await status(link.target)
      if (result === 404 || result === 410) console.log(`BROKEN ${result} ${link.where} ${link.target}`)
      else if (typeof result !== 'number' || result >= 400) console.log(`CHECK BY HAND ${result} ${link.where} ${link.target}`)
    }
  }
  await Promise.all(Array.from({ length: 16 }, worker))
}

process.exitCode = problems.length ? 1 : 0

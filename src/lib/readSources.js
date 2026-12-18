import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

// The answer of a JavaScript challenge, then the entry file, then the rest
const order = ['solution.js', 'index.jsx']
const rank = (name) => (order.includes(name) ? order.indexOf(name) : order.length)

// Runs at build time
export const readSources = async (slug) => {
  const folder = path.join(process.cwd(), 'src', 'challenges', slug)
  const names = (await readdir(folder)).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  return Promise.all(
    names.map(async (name) => ({ name, code: await readFile(path.join(folder, name), 'utf8') }))
  )
}

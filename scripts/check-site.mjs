// Confirm every file in ./site matches its manifest entry and that nothing is marked members-only.
import {createHash} from 'node:crypto'
import {readFile, readdir} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const site = fileURLToPath(new URL('../site/', import.meta.url))
const manifest = JSON.parse(await readFile(path.join(site, 'manifest.json'), 'utf8'))
const walk = async dir => (await Promise.all((await readdir(dir, {withFileTypes: true})).map(e =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : [path.relative(site, path.join(dir, e.name)).split(path.sep).join('/')]))).flat()
const problems = []
if (manifest.build !== 'public') problems.push('Manifest is not a public build')
const listed = new Set(manifest.files.map(f => f.path))
for (const file of (await walk(site)).filter(f => f !== 'manifest.json')) if (!listed.has(file)) problems.push('Not in manifest: ' + file)
for (const f of manifest.files) {
  if (f.protected) problems.push('Members-only file: ' + f.path)
  try {
    const hash = createHash('sha256').update(await readFile(path.join(site, f.path))).digest('hex')
    if (hash !== f.sha256) problems.push('Changed since build: ' + f.path)
  } catch { problems.push('Missing: ' + f.path) }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log(`Site matches its manifest: ${manifest.files.length} public files.`)

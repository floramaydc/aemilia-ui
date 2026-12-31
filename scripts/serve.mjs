// Serve the public Aemilia site from ./site at http://127.0.0.1:<port>/aemilia/.
// No dependencies. Pages use absolute /aemilia/ links, so the site is mounted at that path.
import {createServer} from 'node:http'
import {readFile, stat} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const site = fileURLToPath(new URL('../site/', import.meta.url))
const port = Number(process.env.PORT) || 4400
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml'
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname === '/' || url.pathname === '/aemilia') {
    res.writeHead(302, {Location: '/aemilia/'}); return res.end()
  }
  if (!url.pathname.startsWith('/aemilia/')) { res.writeHead(404); return res.end('Not found') }
  let target = path.resolve(site, '.' + decodeURIComponent(url.pathname.slice('/aemilia'.length)))
  if (target !== site.slice(0, -1) && !target.startsWith(site)) { res.writeHead(404); return res.end('Not found') }
  try {
    if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html')
    const body = await readFile(target)
    res.writeHead(200, {'Content-Type': types[path.extname(target)] || 'application/octet-stream'})
    res.end(body)
  } catch {
    res.writeHead(404); res.end('Not found')
  }
}).listen(port, '127.0.0.1', () => console.log(`Aemilia is running at http://127.0.0.1:${port}/aemilia/`))

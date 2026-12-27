/* eslint-disable no-undef */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'

const args = process.argv.slice(2)
const valueFor = (name, fallback) => {
  const index = args.indexOf(name)
  return index >= 0 ? (args[index + 1] ?? fallback) : fallback
}
const root = resolve(valueFor('--root', new URL('../dist', import.meta.url).pathname))
const port = Number(valueFor('--port', '4173'))
const host = '127.0.0.1'
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function safePath(urlPath) {
  let pathname
  try {
    pathname = decodeURIComponent(urlPath.split('?')[0])
  } catch {
    return null
  }
  const relative = pathname.replace(/^\/+/, '')
  const candidate = resolve(root, relative)
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) return null
  return candidate
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-robots-tag': 'noindex, nofollow, noarchive',
  })
  response.end(JSON.stringify(body))
}

const server = createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method ?? ''))
    return sendJson(response, 405, { error: 'Method not allowed' })
  const requestUrl = new URL(request.url ?? '/', `http://${host}:${port}`)
  if (requestUrl.pathname === '/__atelier_house_status')
    return sendJson(response, 200, { ok: true, mode: 'offline-demo', host, port })
  const requested = safePath(requestUrl.pathname)
  if (!requested) return sendJson(response, 400, { error: 'Invalid path' })
  let file = requested
  if (!existsSync(file) || !statSync(file).isFile()) {
    if (extname(requested)) return sendJson(response, 404, { error: 'Not found' })
    file = resolve(root, 'index.html')
  }
  const extension = extname(file).toLowerCase()
  const isHtml = extension === '.html'
  response.writeHead(200, {
    'content-type': mime[extension] ?? 'application/octet-stream',
    'cache-control': isHtml ? 'no-store' : 'public, max-age=31536000, immutable',
    'x-robots-tag': 'noindex, nofollow, noarchive',
    'x-content-type-options': 'nosniff',
  })
  if (request.method === 'HEAD') return response.end()
  createReadStream(file).pipe(response)
})

server.on('error', (error) => {
  console.error(`Atelier House server could not start on ${host}:${port}: ${error.message}`)
  process.exitCode = 1
})
server.listen(port, host, () => {
  console.log(`Atelier House offline demo ready at http://${host}:${port}/`)
})

const shutdown = () => server.close(() => process.exit(0))
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

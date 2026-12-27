/* eslint-disable no-undef */
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'

const root = resolve(import.meta.dirname, '..')
const archive = join(root, 'portable', 'Atelier-House-Portable-Windows-x64.zip')
if (!existsSync(archive))
  throw new Error('Portable archive is missing. Run pnpm build:portable first.')
const extracted = mkdtempSync(join(tmpdir(), 'atelier-house-portable-'))
const archiveHash = createHash('sha256').update(readFileSync(archive)).digest('hex')
const expand = spawnSync('tar.exe', ['-xf', archive, '-C', extracted], { stdio: 'inherit' })
if (expand.status !== 0) throw new Error('Could not extract portable archive.')
const packageRoot = existsSync(join(extracted, 'Atelier-House-Portable-Windows-x64'))
  ? join(extracted, 'Atelier-House-Portable-Windows-x64')
  : extracted
const node = join(packageRoot, 'runtime', 'node.exe')
const server = join(packageRoot, 'server', 'server.mjs')
const dist = join(packageRoot, 'app', 'dist')
if (![node, server, join(dist, 'index.html')].every(existsSync))
  throw new Error('Portable archive is missing required runtime or application files.')
const serverProcess = spawn(node, [server, '--root', dist, '--port', '4173'], {
  cwd: packageRoot,
  stdio: 'ignore',
  windowsHide: true,
})
try {
  let ready = false
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      ready = (await fetch('http://127.0.0.1:4173/__atelier_house_status')).ok
    } catch {
      // The bundled server may still be starting.
    }
    if (ready) break
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 250))
  }
  if (!ready) throw new Error('Extracted portable server did not become ready.')
  for (const path of ['/', '/shop', '/product/marlow-sofa', '/admin/login', '/missing-route']) {
    const response = await fetch(`http://127.0.0.1:4173${path}`)
    if (!response.ok) throw new Error(`${path} returned ${response.status}`)
  }
  const traversal = await fetch('http://127.0.0.1:4173/%2e%2e/%2e%2e/package.json')
  if (traversal.status !== 400 && traversal.status !== 404)
    throw new Error('Path traversal was not rejected.')
  const files = readdirSync(packageRoot, { recursive: true })
  if (files.some((file) => file.includes('node_modules') || file.endsWith('.env')))
    throw new Error('Portable archive contains development-only files.')
  console.log(
    `Portable acceptance PASS. Extracted package tested outside workspace. SHA-256: ${archiveHash}`,
  )
} finally {
  serverProcess.kill()
  await new Promise((resolvePromise) => {
    if (serverProcess.exitCode !== null) resolvePromise()
    else serverProcess.once('exit', resolvePromise)
  })
  rmSync(extracted, { recursive: true, force: true })
}

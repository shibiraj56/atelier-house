/* eslint-disable no-undef */
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const root = resolve(import.meta.dirname, '..')
const outputRoot = join(root, 'portable')
const packageName = 'Atelier-House-Portable-Windows-x64'
const packageRoot = join(outputRoot, packageName)
const run = (command, args) => {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (result.status !== 0) throw new Error(`${command} failed with exit code ${result.status}`)
}

run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['build'])
rmSync(packageRoot, { recursive: true, force: true })
mkdirSync(join(packageRoot, 'app', 'dist'), { recursive: true })
mkdirSync(join(packageRoot, 'runtime'), { recursive: true })
mkdirSync(join(packageRoot, 'server'), { recursive: true })
mkdirSync(join(packageRoot, 'docs'), { recursive: true })
mkdirSync(join(packageRoot, 'licenses'), { recursive: true })
mkdirSync(join(packageRoot, 'backups'), { recursive: true })
cpSync(join(root, 'dist'), join(packageRoot, 'app', 'dist'), { recursive: true })
cpSync(join(root, 'scripts', 'portable-server.mjs'), join(packageRoot, 'server', 'server.mjs'))
cpSync(
  join(root, 'scripts', 'portable-launcher.ps1'),
  join(packageRoot, 'Atelier House Launcher.ps1'),
)
cpSync(
  join(root, 'scripts', 'portable-launcher.cmd'),
  join(packageRoot, 'Atelier House Launcher.cmd'),
)
const nodePath = process.execPath
if (!existsSync(nodePath)) throw new Error(`Bundled Node runtime was not found at ${nodePath}`)
cpSync(nodePath, join(packageRoot, 'runtime', 'node.exe'))
const nodeLicense = ['C:\\Program Files\\nodejs\\LICENSE', join(dirname(nodePath), 'LICENSE')].find(
  existsSync,
)
writeFileSync(
  join(packageRoot, 'licenses', 'Node.js-LICENSE.txt'),
  nodeLicense
    ? readFileSync(nodeLicense)
    : 'Node.js license: https://github.com/nodejs/node/blob/main/LICENSE\n',
)
writeFileSync(
  join(packageRoot, 'licenses', 'THIRD-PARTY-NOTICES.txt'),
  'Atelier House Portable includes the Node.js runtime and the compiled application bundle. Application dependency licenses are available from the project lockfile and their upstream package repositories. Node.js license is included in this folder.\n',
)
cpSync(
  join(root, 'docs', 'WINDOWS_LAUNCHER_GUIDE.md'),
  join(packageRoot, 'docs', 'WINDOWS_LAUNCHER_GUIDE.md'),
)
cpSync(
  join(root, 'docs', 'PORTABLE_DATA_BACKUP_GUIDE.md'),
  join(packageRoot, 'docs', 'PORTABLE_DATA_BACKUP_GUIDE.md'),
)
writeFileSync(join(packageRoot, 'backups', '.gitkeep'), '')
writeFileSync(
  join(packageRoot, 'README.txt'),
  'Atelier House Portable\r\n\r\nDouble-click "Atelier House Launcher.cmd". Choose Start local website, then Open storefront or Open admin dashboard.\r\n\r\nDemo admin: demo@atelier-house.local\r\nPassword: demo-mode\r\n\r\nThis is a local demonstration only. It uses loopback HTTP and browser IndexedDB. It does not connect to Supabase. See docs for backup and troubleshooting guidance.\r\n',
)
writeFileSync(
  join(packageRoot, 'VERSION.json'),
  `${JSON.stringify({ name: packageName, version: '1.0.0', generatedAt: new Date().toISOString(), architecture: 'windows-x64', server: '127.0.0.1:4173', launcher: 'command-script', nodeRuntimeBundled: true }, null, 2)}\n`,
)
const archive = join(outputRoot, `${packageName}.zip`)
rmSync(archive, { force: true })
const escapedRoot = packageRoot.replaceAll("'", "''")
const escapedArchive = archive.replaceAll("'", "''")
run('powershell.exe', [
  '-NoProfile',
  '-NonInteractive',
  '-Command',
  `Compress-Archive -Path '${escapedRoot}\\*' -DestinationPath '${escapedArchive}' -CompressionLevel Optimal`,
])
const hash = createHash('sha256').update(readFileSync(archive)).digest('hex')
writeFileSync(`${archive}.sha256`, `${hash}  ${basename(archive)}\n`)
console.log(`Portable package: ${archive}`)
console.log(`SHA-256: ${hash}`)

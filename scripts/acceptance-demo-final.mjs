/* eslint-disable no-undef */
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const steps = [
  [
    'normalize generated image manifest',
    ['exec', 'prettier', '--write', 'docs/image-asset-manifest.json'],
  ],
  ['offline functionality', ['acceptance:offline']],
  ['photography integrity', ['images:verify']],
  ['performance targets', ['performance:offline']],
  ['portable package build', ['build:portable']],
  ['portable package acceptance', ['acceptance:portable']],
  [
    'normalize generated image manifest',
    ['exec', 'prettier', '--write', 'docs/image-asset-manifest.json'],
  ],
  ['final formatting', ['format:check']],
  ['final lint', ['lint']],
  ['final typecheck', ['typecheck']],
]

for (const [label, args] of steps) {
  console.log(`\n[demo-final] ${label}`)
  const result = spawnSync(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: {
      ...process.env,
      VITE_APP_MODE: 'demo',
      VITE_CATALOGUE_SOURCE: 'demo',
      VITE_SUPABASE_URL: '',
      VITE_SUPABASE_PUBLISHABLE_KEY: '',
    },
  })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

console.log('\nFinal offline demonstration acceptance PASS.')

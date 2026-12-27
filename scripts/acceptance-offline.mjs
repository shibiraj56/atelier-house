/* global process, console */
import { spawnSync } from 'node:child_process'

const run = (label, args) => {
  console.log(`\n[offline] ${label}`)
  const result = spawnSync('pnpm', args, {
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

run('format', ['format:check'])
run('lint', ['lint'])
run('typecheck', ['typecheck'])
run('unit tests', ['test'])
run('photography verification', ['images:verify'])
run('offline browser acceptance', [
  'exec',
  'playwright',
  'test',
  'tests/e2e/offline-demo.spec.ts',
  'tests/e2e/smoke.spec.ts',
  'tests/e2e/storefront-image-rendering.spec.ts',
  'tests/e2e/phase05-whatsapp-seo.spec.ts',
])
run('production build', ['build'])
run('dependency audit', ['audit', '--prod'])
console.log('\nDocker-free offline acceptance PASS.')

/* global process, console */
import { spawnSync } from 'node:child_process'

const localKeys = [
  'PHASE03_SUPABASE_URL',
  'PHASE03_SUPABASE_ANON_KEY',
  'PHASE03_SUPABASE_SERVICE_ROLE_KEY',
]
const missing = localKeys.filter((name) => !process.env[name])
if (missing.length) {
  console.error(`Phase 05.2 requires a running local Supabase stack and ${missing.join(', ')}.`)
  process.exit(1)
}

const run = (label, command, args, extraEnv = {}) => {
  console.log(`\n[Phase 05.2] ${label}`)
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, ...extraEnv },
  })
  if (result.status !== 0) {
    console.error(`[Phase 05.2] FAILED: ${label}`)
    process.exit(result.status ?? 1)
  }
}

const pnpm = (label, args, extraEnv) => run(label, 'pnpm', args, extraEnv)
const connectedEnv = {
  VITE_SUPABASE_URL: process.env.PHASE03_SUPABASE_URL,
  VITE_SUPABASE_PUBLISHABLE_KEY: process.env.PHASE03_SUPABASE_ANON_KEY,
}

pnpm('format', ['format:check'])
pnpm('lint', ['lint'])
pnpm('typecheck', ['typecheck'])
pnpm('unit tests', ['test'])
pnpm('database integrity', ['db:integrity'])
pnpm('security matrix', ['security:phase03'])
pnpm('catalogue integration', ['catalogue:phase04'])
pnpm('image verification', ['images:verify'])
pnpm(
  'connected admin Playwright',
  ['exec', 'playwright', 'test', 'tests/e2e/admin-auth.spec.ts', 'tests/e2e/admin-content.spec.ts'],
  connectedEnv,
)
pnpm(
  'responsive and accessibility evidence',
  ['exec', 'playwright', 'test', 'tests/e2e/phase0521-evidence.spec.ts'],
  connectedEnv,
)
pnpm('demo storefront Playwright', ['exec', 'playwright', 'test', 'tests/e2e/smoke.spec.ts'], {
  VITE_SUPABASE_URL: '',
  VITE_SUPABASE_PUBLISHABLE_KEY: '',
  VITE_CATALOGUE_SOURCE: 'demo',
})
pnpm('production build', ['build'])
pnpm('dependency audit', ['audit', '--prod'])

console.error(
  '\n[Phase 05.2] FAIL: executable checks passed, but full Phase 05.2 acceptance is still blocked by the unimplemented 30-scenario traceability run, isolated migration replay, and complete admin accessibility evidence.',
)
process.exit(1)

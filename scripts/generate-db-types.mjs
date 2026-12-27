/* global process, console */
import { execFileSync, execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
const command = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm'
const generated =
  process.platform === 'win32'
    ? execSync('pnpm dlx supabase@latest gen types typescript --local --schema public', {
        encoding: 'utf8',
      })
    : execFileSync(
        command,
        ['dlx', 'supabase@latest', 'gen', 'types', 'typescript', '--local', '--schema', 'public'],
        { encoding: 'utf8' },
      )
writeFileSync('src/lib/supabase/database.types.ts', generated, 'utf8')
console.log('Generated src/lib/supabase/database.types.ts from the local schema.')

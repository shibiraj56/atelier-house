# Supabase setup

Requirements: Docker Desktop and the Supabase CLI. The CLI is invoked through `pnpm dlx supabase@latest` so it is reproducible without adding a global executable.

Commands:

```text
pnpm supabase:start
pnpm supabase:status
pnpm db:reset:local
pnpm db:types
pnpm supabase:stop
```

The local stack uses ports 54321–54324 and is isolated from remote projects. `supabase/config.jsonc` disables public signup. Never copy local service-role values into Vite environment files or commit them.

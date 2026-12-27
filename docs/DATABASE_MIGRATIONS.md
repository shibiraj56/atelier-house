# Database migrations

Migrations live under `supabase/migrations` and are applied by the local CLI. The safe local replay command is `pnpm db:reset:local`; it is explicitly local and destructive. No remote project is linked or modified. Generated database types are produced from the live local schema with `pnpm db:types` and stored at `src/lib/supabase/database.types.ts`.

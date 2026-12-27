# Atelier House — Offline Demo

Premium Tamil Nadu furniture catalogue demonstration for SR Code Labs. The hosted demo uses explicit offline demo mode with IndexedDB persistence, while the connected Supabase architecture remains available for a separately configured production deployment.

## Start

```bash
pnpm install
pnpm dev
```

The app starts without Docker, PostgreSQL, Supabase services or external APIs. Copy `.env.example` to `.env.local` for local configuration. Never add service-role credentials to frontend env files.

The hosted demo is intentionally noindex and clearly illustrative. Admin edits are stored only in the current browser's IndexedDB database; they do not affect another visitor's browser or any Supabase database. Demo authentication is not production security, and the catalogue photography is presented as illustrative AI-generated demo content.

## Deployment preparation

GitHub and Vercel preparation is documented in:

- `docs/GITHUB_DEPLOYMENT_GUIDE.md`
- `docs/VERCEL_DEPLOYMENT_GUIDE.md`
- `docs/HOSTED_DEMO_ACCEPTANCE.md`

The supported Vercel demo variables are `VITE_APP_NAME=Atelier House`, `VITE_APP_MODE=demo`, `VITE_CATALOGUE_SOURCE=demo`, and `VITE_SITE_URL=<assigned-demo-url>`. Supabase credentials are not required in demo mode.

## Verification

```bash
pnpm build
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test
pnpm test:e2e
```

# Vercel Demo Deployment Guide

## Project settings

Use the repository root as the Vercel project root.

| Setting           | Value                            |
| ----------------- | -------------------------------- |
| Framework preset  | Vite                             |
| Install command   | `pnpm install --frozen-lockfile` |
| Build command     | `pnpm build`                     |
| Output directory  | `dist`                           |
| Production branch | `main`                           |

The checked-in `vercel.json` provides the Vite build, React Router fallback, security headers, demo `noindex` protection and immutable caching for `/images/*` and `/assets/*`. Vercel's filesystem handling serves valid built files before the SPA fallback, so image requests are not intentionally rewritten to `index.html`.

## Demo environment variables

Configure these as Vercel project variables for Preview and Production:

```text
VITE_APP_NAME=Atelier House
VITE_APP_MODE=demo
VITE_CATALOGUE_SOURCE=demo
VITE_SITE_URL=https://<assigned-vercel-demo-url>
```

Do not add `VITE_SUPABASE_URL` or `VITE_SUPABASE_PUBLISHABLE_KEY` for the hosted demo. Never add a service-role key to Vercel or any client-visible variable. Connected mode is explicit and must be configured separately; it does not silently fall back to demo mode.

## Hosted demo boundaries

- The storefront and admin are an interactive demonstration.
- Admin changes persist in the current browser's IndexedDB storage only.
- One visitor's browser cannot modify another visitor's catalogue through the demo repository.
- Clearing browser storage removes local demo changes; use the built-in backup export first.
- Demo authentication is not production-grade authorization.
- Photography is illustrative AI-generated demo content.
- The site remains `noindex, nofollow` through the document metadata and response header.

## Verification before deployment

Run the complete local checks in `docs/HOSTED_DEMO_ACCEPTANCE.md`. After deployment, verify `/`, `/shop`, `/product/marlow-sofa`, `/category/living-room`, `/collections`, `/gallery`, `/admin/login` and `/admin` by direct navigation and refresh. Confirm that WebP files return image content, the demo admin persists changes, no Supabase request is made in demo mode, and the deployed URL remains noindex.

This guide does not authorize deployment or change connected Supabase resources.

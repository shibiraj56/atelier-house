# Performance Optimization Report

## Bundle findings

Before this phase, the public catalogue imported `demo-admin-repository.ts`, which also contains browser image compression, media mutation, ZIP export/import and admin management logic. That made admin-only functionality reachable from the public catalogue dependency graph.

The catalogue now imports the lightweight `demo-store.ts` read path. The production build retains route-level chunks for admin pages and keeps the admin repository out of the public catalogue module. The public entry chunk is approximately 325 kB raw / 104 kB gzip; the homepage JavaScript transfer in Lighthouse is approximately 227 kB across its loaded scripts.

## Preserved behavior

- No Supabase resource or remote database was changed.
- No Docker or paid service was introduced.
- IndexedDB state and uploaded media remain shared with the existing demo repository.
- Accepted WebP photographs, responsive variants, product mappings and provenance remain unchanged.
- Admin routes remain lazy-loaded and production Supabase mode remains separate.

## Remaining bottleneck

The desktop target passes, but the mobile median is Performance 86, LCP 2,776 ms and TBT 394 ms. The mobile LCP/TBT work remains outstanding and is deferred to Phase 07. Subsequent phases must run `pnpm performance:offline` (or an equivalent fresh-preview regression check), and final performance acceptance must pass before production deployment.

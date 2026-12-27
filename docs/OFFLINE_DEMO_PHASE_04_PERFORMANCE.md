# Offline Demo Phase 4 — Advanced Performance Optimization

## Status

**FAIL — performance acceptance remains open.** The offline storefront and demo administration architecture were preserved, and the public storefront no longer statically imports the heavy demo-admin repository. The required mobile Lighthouse targets are not yet met.

This phase does not change the Phase 03.2 deferral. Connected Supabase architecture, authentication, RLS, storage, IndexedDB persistence, image provenance and the Phase 05.2.1 connected acceptance boundary remain unchanged.

## Implemented

- Kept storefront and admin route modules lazy-loaded.
- Split the public catalogue's read-only IndexedDB access into `src/features/catalog/demo-store.ts`.
- Kept image compression, ZIP backup, admin mutations and demo administration code out of the public catalogue read path.
- Added the reproducible `pnpm performance:offline` command.
- Added repeated Lighthouse JSON evidence and route-level reports under `tests/evidence/performance/`.
- Preserved the existing optimized WebP assets and responsive image behavior.

## Acceptance rule

The performance targets are preserved exactly: mobile performance ≥90, desktop performance ≥95, LCP ≤2.5 seconds, TBT ≤200 ms, CLS ≤0.1, and accessibility/best practices ≥95. The command exits nonzero when a mandatory target fails. No score is lowered or fabricated.

## Remaining work

Mobile median performance, LCP and TBT require further optimization and verification in Phase 07. Performance regression monitoring is required for subsequent phases, and final performance acceptance is required before production deployment.

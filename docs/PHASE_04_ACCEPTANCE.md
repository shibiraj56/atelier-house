# Phase 04 Acceptance — Dynamic Supabase Product Catalogue

## Status

**IMPLEMENTED — ACCEPTED WITH PERFORMANCE DEFERRAL**

The Phase 03.2 Lighthouse result remains **FAIL** and is not changed by this phase. Its mobile/desktop performance and TBT targets remain deferred to Phase 07. Phase 04 records functional, database, authentication and security acceptance separately from that performance decision.

## Delivered

- Explicit `VITE_CATALOGUE_SOURCE=demo|supabase` selection.
- Demo mode with no Supabase initialization or network fallback.
- Typed repository/domain mapping for products, categories, collections, banners and public settings.
- Published-only public projection with request-quote price protection.
- URL-backed search, filters, stable sorting and 12-item pagination.
- Loading, empty, error and retry handling on the shop and product detail flows.
- Lightweight 30-second request cache and stale-response protection.
- Existing authentication, RLS, storage restrictions and audit controls preserved.

## Verification

| Area                              |         Result | Evidence                            |
| --------------------------------- | -------------: | ----------------------------------- |
| Typecheck/build                   |           PASS | `pnpm typecheck`, `pnpm build`      |
| Unit tests                        |           PASS | 6/6                                 |
| Database integrity                |           PASS | 12/12                               |
| Phase 03 security regression      |           PASS | 34/34                               |
| Phase 03.2 performance acceptance | FAIL preserved | See `docs/PHASE_03_2_ACCEPTANCE.md` |
| Phase 04 Lighthouse gate          |       Deferred | Required again in Phase 07          |

## Performance regression snapshot

The retained production build entry bundle is **323.45 kB / 103.38 kB gzip**, compared with the Phase 03.2 baseline of **323.34 kB / 103.35 kB gzip**. This is a recorded regression snapshot only; it does not alter or replace the original Lighthouse measurements or acceptance result.

## Regression monitoring and release gate

Subsequent phases must record demo and connected-mode bundle/build measurements and must not regress the completed JavaScript optimizations. Phase 07 must rerun the original Lighthouse mobile/desktop targets, TBT limits, bundle review, and production-like storefront checks. Final performance acceptance is required before production deployment.

## Data preservation

No remote Supabase project was linked or modified. Existing local seed data, authentication policies, RLS policies, storage restrictions, audit requirements and Phase 03.2 measurements were preserved.

## Limitations

Media rows without seeded public assets use the existing illustrative placeholder treatment. Full admin catalogue CRUD, upload workflows, checkout and messaging remain outside Phase 04.

**Phase 05 readiness: NOT STARTED — awaiting the separate Phase 05 prompt.**

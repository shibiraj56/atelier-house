# Phase 03 acceptance

Phase 03 adds a versioned PostgreSQL schema, local Supabase config, RLS and Storage policies, typed database output, deterministic catalogue seed, trusted Auth provisioning foundation, protected admin UI and real local security tests. It deliberately does not implement product CRUD or a remote deployment.

Local verification was run against Docker-backed Supabase with a fresh migration replay and real anonymous, ordinary authenticated, editor, suspended and owner clients. See `scripts/phase03-security-tests.mjs` for the executable checks.

Phase 03.2 remains **FAIL** for performance acceptance. Separately, the Phase 03 functional, authentication, database and security acceptance is complete: 34/34 RLS and Storage checks passed; unit tests passed 6/6; configured authentication E2E passed 10/10 across desktop and mobile; storefront E2E passed 13 tests with one platform-specific skip. The public entry is 323.34 kB (103.35 kB gzip). Lighthouse medians remain mobile 81 and desktop 87 with TBT 681 ms and 316 ms. The approved deferral is recorded in `docs/PERFORMANCE_DEFERRAL.md`.

Phase 04 readiness: **APPROVED WITH PERFORMANCE DEFERRAL**. Performance regression monitoring is required in subsequent phases, and final performance acceptance remains required before production deployment.

The later Phase 05 catalogue expansion preserves this boundary: functional catalogue counts and data integrity are recorded separately from performance acceptance. It does not alter the original Phase 03.2 FAIL measurements or approve Phase 05/05.1.

## Phase 04 handoff

Phase 04 readiness is **APPROVED WITH PERFORMANCE DEFERRAL**. This does not mark Phase 03.2 as PASS. Refer to `PHASE_04_ACCEPTANCE.md` for the separate functional/database/security result and `PERFORMANCE_DEFERRAL.md` for the unchanged Phase 07 Lighthouse requirements.

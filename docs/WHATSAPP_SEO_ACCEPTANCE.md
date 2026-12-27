# WhatsApp and SEO Acceptance

## Acceptance status: PASS

The Phase 5 functional acceptance gate passes. The engineering regression passed, including the new enquiry tests. The acceptance gate remains separate from the deferred performance gate.

Covered behavior:

- Product and general enquiry message preparation.
- English and Tamil Unicode messages.
- WhatsApp URL encoding and explicit-click-only navigation.
- Invalid and missing number safeguards.
- Request-quote price protection.
- Localhost link protection.
- Demo noindex and admin exclusion.
- Route metadata, canonical rules and structured-data safeguards.
- No required Supabase requests in demo mode.

`pnpm acceptance:offline`, image verification, new enquiry tests, accessibility checks, production build and dependency audit all pass. Lighthouse performance remains FAIL and deferred to Phase 07; its targets are unchanged.

The latest `pnpm performance:offline` regression result remains **FAIL**: mobile median Performance 63, LCP 3,877 ms and TBT 1,363 ms; desktop median Performance 98, LCP 737 ms and TBT 110 ms. These values are retained in `tests/evidence/performance-phase04-summary.json` and are not used to lower the Phase 07 targets.

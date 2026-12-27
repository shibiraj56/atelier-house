# Offline Demo Phase 5 — WhatsApp Enquiries, Contact Management and SEO

## Implementation status

Phase 5 functionality is implemented for the Docker-free demo while preserving the connected Supabase architecture. Enquiries are prepared locally and only leave the browser after an explicit customer click on a WhatsApp link. No message is automatically sent or stored.

Implemented surfaces:

- Product-specific enquiry previews with SKU, category, factual price/request-quote handling, material, colour, customization state and local/public link rules.
- General contact enquiry preview, copy action and optional WhatsApp action.
- English and Tamil message templates with Unicode URL encoding.
- Demo site settings for WhatsApp, default enquiry text, directions and social/site URLs.
- Safe external URL validation and invalid WhatsApp number handling.
- Route metadata, canonical behavior, Open Graph fields and conservative Organization/Product JSON-LD.
- Demo noindex protection and admin route exclusion.

The Phase 03.2 / Phase 04 performance failure remains preserved and deferred to Phase 07. This phase does not mark connected Phase 05.2.1 acceptance PASS.

## Performance regression result

The Phase 5 regression command completed its fresh three-run preview measurement but failed the unchanged mandatory thresholds: mobile median Performance **63**, LCP **3,877 ms** and TBT **1,363 ms**; desktop median Performance **98**, LCP **737 ms** and TBT **110 ms**. This is recorded as a new regression result; the original Phase 4 baseline remains unchanged in `docs/PERFORMANCE_BASELINE.md`.

## Verification

Unit coverage is in `tests/unit/whatsapp-seo.test.ts`. Existing offline Playwright coverage remains the source of truth for no-Supabase behavior, responsive layouts and accessibility. Real WhatsApp delivery is intentionally not tested.

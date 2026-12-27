# Phase 08.1.1 — Navigation Repair Final Acceptance

**Project:** Atelier House
**Status:** PASS
**Scope:** Navigation scroll restoration, sticky header readability and controlled performance verification

## Delivered repair

- Added a centralized `ScrollManager` to the storefront layout.
- New pathname navigation and product/category/collection navigation start at the top.
- Browser Back and Forward restore the saved route position.
- Query-only filter changes and language changes preserve the current position.
- Hash navigation remains target-driven.
- Lazy-loaded route changes are handled after layout, with a bounded resize observation for restored positions.
- Replaced the translucent sticky header with an opaque ivory background, stronger stacking context and improved shadow.
- Added Playwright coverage for navigation, Back/Forward, filters, language switching, mobile navigation and header readability.

## Controlled performance comparison

The comparison used the same repository revision, Playwright Chromium build and local Lighthouse runner. The baseline was checked from accepted commit `a61df27`; the repaired build was checked after the navigation repair. Each mode used three mobile and three desktop runs.

| Build             | Mobile performance | Mobile LCP | Mobile TBT | Desktop performance | Desktop LCP | Desktop TBT |  CLS |
| ----------------- | -----------------: | ---------: | ---------: | ------------------: | ----------: | ----------: | ---: |
| Baseline median   |                 76 |   2,431 ms |   970.5 ms |                  82 |      620 ms |      394 ms |    0 |
| Repaired median   |                 99 |   2,271 ms |    11.5 ms |                 100 |      554 ms |        0 ms |    0 |
| Acceptance target |                ≥90 |  ≤2,500 ms |    ≤200 ms |                 ≥95 |   ≤2,500 ms |     ≤200 ms | ≤0.1 |

Individual repaired runs also passed the thresholds: mobile performance 98/99/99 with TBT 11.5/4/27.8 ms; desktop performance 100/100/100 with TBT 0/0/0 ms.

The original failing baseline measurements are preserved above and were not changed. Their long tasks included large `Unattributable` tasks (up to 1,454 ms), demonstrating substantial local runner variance. Earlier noisy repaired samples were retained as working evidence; final acceptance is based on the controlled three-run repaired sample after stopping orphaned preview processes and removing continuous scroll polling. The final implementation is event-driven and uses only a bounded `ResizeObserver` during restoration.

The SEO score remains intentionally limited by the hosted demo/noindex policy and is not part of this navigation performance gate.

## Verification results

- `pnpm acceptance:offline` — PASS; 32 passed, 2 intentionally skipped.
- `pnpm images:verify` — PASS; 100 products, 137 original photographs, 530 responsive variants, zero duplicate primary assignments and zero broken references.
- Navigation Playwright suite — PASS; 11 passed, 1 intentionally skipped.
- `pnpm format:check` — PASS.
- ESLint — PASS.
- TypeScript — PASS.
- Unit tests — PASS.
- Production build — PASS.
- Dependency audit — PASS; no known vulnerabilities.
- Manifest formatting — PASS; the generated manifest is formatted by the verification script and documented in `docs/IMAGE_MANIFEST_FORMATTING_POLICY.md`.
- Supabase, Docker and remote database resources — unchanged.

The two skipped checks are the existing intentional visual/mobile-navigation exclusions in the test suite; they do not indicate a failed assertion.

## Git and deployment

- Repair commit: `1e177e851ef976dc451bde387a1f426e61e612c2` (`fix: restore page scroll on navigation and improve sticky header`).
- GitHub push: PASS; `main` was pushed to `origin/main` without force-pushing.
- Live Vercel routes `/`, `/shop`, `/collections`, `/contact` and the representative WebP asset returned HTTP 200.
- Live browser verification: Shop was scrolled to 2,896 px, navigation to New Arrivals landed at 0 px, and the header reported `position: sticky`, `z-index: 50` and `rgb(250, 248, 244)`.
- Connected Supabase acceptance remains separate from offline demo acceptance.
- Phase 07 performance deferral and existing production architecture are preserved.

## Final acceptance

The targeted Phase 08.1.1 navigation and sticky-header repair is accepted locally and verified on the accessible Vercel deployment. The required repair commit is present on `origin/main`.

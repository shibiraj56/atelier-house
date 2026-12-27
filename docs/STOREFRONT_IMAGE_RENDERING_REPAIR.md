# Storefront Image Rendering Repair

## Status: PASS for local demo rendering

The browser-level repair found and corrected the storefront rendering failure without replacing or regenerating any accepted photography.

## Root causes

1. The shared `photoSet()` path builder received a filename with `-1600.webp` already removed. It therefore emitted extensionless `srcset` candidates such as `...-640 640w`. Chromium selected those failed candidates and `FurnitureVisual` hid the image on error.
2. Seventeen existing generated product mappings used product slugs that did not match their accepted on-disk filenames. The accepted manifest filenames were restored through an explicit mapping table.
3. Valid images were still classified with placeholder styling in several inline storefront assets, causing the beige placeholder treatment to remain visible.
4. The demo homepage did not render the three existing homepage banners at all.
5. The homepage collection grid used a translated card without enough lower padding, producing visible clipping risk.

## Files changed

- `src/features/catalog/data.ts` — corrected responsive source-set generation and mapped legacy generated filenames.
- `src/components/shared/furniture-visual.tsx` — distinguishes valid image assets from true placeholders.
- `src/styles/index.css` — applies placeholder overlays only to true placeholder visuals.
- `src/pages/storefront/home-page.tsx` — renders demo banners and corrects collection-grid spacing.
- `tests/e2e/storefront-image-rendering.spec.ts` — verifies actual Chromium image loads across shop pagination, categories, collections, gallery and product detail, including lazy-loaded images and responsive sources.

## Browser verification

In explicit local demo mode:

- Desktop image-rendering suite: 3 rendering checks passed.
- Mobile image-rendering suite: 3 rendering checks passed.
- Shop pagination: all 100 product placements traversed.
- Categories: all 12 routes traversed.
- Collections: all 10 routes traversed.
- Homepage banners: 3/3 rendered.
- Lifestyle gallery: 12 placements traversed.
- Product detail responsive image sources: passed.
- Storefront smoke suite: 13 passed, 1 intentional desktop skip for the mobile-only navigation test.
- Six-width English visual evidence: captured at 320, 375, 768, 1024, 1440 and 1920px.
- Tamil homepage evidence: captured at 1440px.
- PNG evidence count: 47 files under `tests/evidence/`.

The rendering assertions require successful image completion, nonzero natural dimensions, visible containers and no `image-fallback` class. They also scroll lazy-loaded images into view before checking them.

## Engineering checks

- `pnpm images:verify`: preserved PASS — 137 originals, zero duplicates, zero broken references.
- Formatting: passed.
- ESLint: 0 warnings and 0 errors.
- TypeScript: passed.
- Unit tests: 6 passed.
- Production build: passed.
- Dependency audit: no known vulnerabilities.

Connected Supabase mode was not claimed in this repair because Docker/Supabase remained unavailable. The connected repository behavior was not weakened and still fails meaningfully when Supabase is unavailable. Phase 03.2 remains FAIL with performance deferred to Phase 07. Phase 05.2.1 remains governed by its separate acceptance blockers; Phase 06 was not started.

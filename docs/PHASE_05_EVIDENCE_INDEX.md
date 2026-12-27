# Phase 05 Evidence Index

## Existing evidence

| Evidence                             | Location                                                         | Result    |
| ------------------------------------ | ---------------------------------------------------------------- | --------- |
| Product contact sheet                | `tests/evidence/catalogue-product-contact-sheet.webp`            | Generated |
| Admin dashboard desktop              | `tests/evidence/admin-dashboard-desktop.png`                     | Captured  |
| Admin dashboard mobile               | `tests/evidence/admin-dashboard-mobile.png`                      | Captured  |
| Storefront home desktop/mobile       | `tests/evidence/home-desktop.png`, `home-mobile.png`             | Captured  |
| Storefront shop desktop/mobile       | `tests/evidence/shop-desktop.png`, `shop-mobile.png`             | Captured  |
| Storefront product desktop/mobile    | `tests/evidence/product-desktop.png`, `product-mobile.png`       | Captured  |
| Storefront collection desktop/mobile | `tests/evidence/collection-desktop.png`, `collection-mobile.png` | Captured  |

Current PNG evidence count is 10. The required 20-screenshot Phase 05.2.1 set was not produced because the local Supabase/Docker runtime became unavailable before the connected evidence suite could run.

## Planned connected evidence

`tests/e2e/phase0521-evidence.spec.ts` is the deterministic evidence test. It targets dashboard, products, product creation, categories, collections, banners, settings, staff, audit and profile at 320, 375, 768, 1024, 1440 and 1920px, with axe checks at 320px and 1440px. It remains unexecuted and is not counted as acceptance evidence.

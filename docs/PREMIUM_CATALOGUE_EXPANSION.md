# Premium catalogue expansion

## Implemented scope

The demo catalogue now contains 100 published products, 12 active categories and 10 collections. The data remains behind the existing catalogue repository, so the same storefront supports the explicitly selected demo source and the existing Supabase source without changing remote resources.

The catalogue includes 12 featured products and 12 new arrivals, unique slugs and SKUs, positive prices, category relationships, collection membership and Tamil Nadu-oriented English names. Product copy is clearly demonstration content; it does not invent a real workshop, address, stock claim or certification.

## Localisation

Category and product names use Tamil Nadu place names and furniture traditions such as Chettinad, Thanjavur, Kaveri, Oonjal and Pooja furniture. The storefront language switcher provides English/Tamil UI labels. Tamil translations are intentionally limited to interface copy and approved catalogue labels rather than fabricated business claims.

## Media status

Six legally reusable Unsplash photographs are stored locally as WebP with five responsive widths each (320, 640, 960, 1440 and 1600). The 150+ distinct-photo target, 12 distinct category covers, 10 distinct collection covers and three distinct banner photographs are not yet met because only six verified source photographs were available in this phase. Reusing a photograph is documented rather than presented as distinct coverage.

The subsequent mandatory unique-photography correction measured ten distinct product-primary assignments across the 100 products and confirmed 90 repeats. Its acceptance status is BLOCKED in `UNIQUE_IMAGE_ACCEPTANCE.md`.

## Acceptance boundary

Functional catalogue acceptance is separate from performance acceptance. Phase 03.2 remains FAIL for its original Lighthouse/TBT measurements; that result is preserved in `PERFORMANCE_DEFERRAL.md` and deferred to Phase 07. No paid service, remote Supabase resource or Phase 06 work was introduced.

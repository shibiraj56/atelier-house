# Atelier House UI/UX Design Audit

## Baseline observed

The existing storefront already had a strong editorial foundation: a walnut/ivory palette, local
responsive photography, a compact header, URL-backed catalogue filters, accessible skip navigation
and a clear enquiry route. Browser inspection was performed against the live Vite demo at mobile,
desktop and the responsive evidence widths.

Prioritized issues found:

1. Product cards relied on large typography but gave limited material context and had weak visual
   differentiation between featured and new-arrival pieces.
2. Mobile filtering worked but did not tell the user how many filters were active.
3. Focus treatment varied between native controls and custom links.
4. The sticky header had little separation from page content while scrolling.
5. The admin header showed the operator but did not keep the offline-demo boundary visible.
6. The illustrative demo contact email used a generic example address.

## Phase 3 changes

- Added consistent focus rings and restrained transition tokens with reduced-motion preservation.
- Added a subtle sticky-header shadow and more balanced mobile brand sizing.
- Added material context and new-arrival/featured badges to reusable product cards.
- Added active-filter counts to the mobile filter control.
- Added a visible “Offline demo” boundary in the admin header.
- Replaced the generic contact email with the configured Atelier House demo address.
- Refined the homepage craft section language without inventing claims or business promises.

## Deliberate non-changes

No checkout, reviews, statistics, delivery promises, certifications, social accounts or remote
services were introduced. Existing catalogue imagery, Supabase architecture, IndexedDB persistence,
backup restoration and the Phase 07 performance deferral remain intact.

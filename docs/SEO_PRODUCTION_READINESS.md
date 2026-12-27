# SEO Production Readiness

The application now provides route-aware titles, descriptions, Open Graph metadata, conservative JSON-LD and production canonical URL handling. Demo mode remains `noindex, nofollow, noarchive` and never publishes a localhost canonical URL.

Production indexing requires all of the following:

- `VITE_APP_MODE=production`.
- A valid public `VITE_SITE_URL` that is not localhost.
- Approved business identity and contact information.
- A production catalogue source and authorized Supabase configuration.
- A deployment-specific sitemap and robots configuration for published records.

Client-side metadata and JSON-LD improve page semantics but do not guarantee indexing. A production deployment should generate a sitemap from the published Supabase catalogue, excluding admin, draft, archived, private-media, search and invalid filter URLs. Dynamic catalogue changes must trigger or be included in the production sitemap generation process.

The current demo intentionally keeps the global noindex safeguard. No fabricated address, rating, review, certification, shipping promise or return policy is emitted.

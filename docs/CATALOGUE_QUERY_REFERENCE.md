# Catalogue Query Reference

Shop state is URL-backed: `q`, `category`, `availability`, `min`, `max`, `sort`, and `page`. Supported sorts are `featured`, `newest`, `price-low`, `price-high`, and `name`. Page size is 12 in the storefront and is capped at 48 in the repository.

Supabase filters, search, ordering and range pagination are applied to `public_catalogue_products`; demo mode uses the same contract against local fixtures. Ties are resolved by product id for stable pagination. Search input is treated as text and wildcard characters are stripped before the PostgREST filter is assembled.

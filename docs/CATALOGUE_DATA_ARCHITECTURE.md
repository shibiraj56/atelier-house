# Phase 04 Catalogue Data Architecture

The storefront has one domain contract and two explicit implementations:

- `demo`: local fixture data only; no Supabase client is constructed and no network request is made.
- `supabase`: the public Supabase client reads published rows through RLS and the `public_catalogue_products` projection. A configured Supabase failure is surfaced to the user and never falls back to demo data.

`src/features/catalog/repository.ts` is the contract. `demo-repository.ts` applies equivalent filtering and pagination locally. `supabase-repository.ts` applies the same query semantics server-side with stable `display_order,id` ordering and a default page size of 12.

The public projection returns regular and sale prices only for `price_visibility = 'visible'`; request-quote rows return null prices. Product, category, collection, banner and public settings mapping is kept separate from presentation types. Private media is never converted into a public URL.

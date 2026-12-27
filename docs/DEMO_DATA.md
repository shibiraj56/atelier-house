# Demo data

The local catalogue lives in `src/features/catalog/data.ts` and is isolated behind typed category, collection and product interfaces. It contains 12 categories, 100 published illustrative products and 10 collections, including Tamil Nadu-localised names and category coverage. Product slugs, IDs and fields are shaped for later Supabase replacement without coupling UI components to the data source.

All copy, INR prices, names and specifications are illustrative. The brand module is centralized at `src/config/brand.ts` and contains placeholders rather than verified business information.

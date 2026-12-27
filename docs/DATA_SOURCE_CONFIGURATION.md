# Data Source Configuration

Set `VITE_CATALOGUE_SOURCE=demo` for the local illustrative catalogue. This is the safe default and does not initialize Supabase.

Set `VITE_CATALOGUE_SOURCE=supabase` together with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for connected mode. Missing credentials produce a visible configuration error. The browser never receives or uses a service-role key.

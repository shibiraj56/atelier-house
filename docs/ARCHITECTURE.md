# Architecture

React + Vite + TypeScript strict mode is used for a portable SPA that can deploy to Vercel or static hosting. React Router owns public and protected admin routes; TanStack Query is provided for server state; Zod owns environment validation; Supabase is an optional, dynamically imported client initialized only when both public values exist.

The project uses a feature-oriented structure. Shared UI is intentionally small and token-driven. Catalog repositories expose a typed interface with an explicit demo or Supabase source; configured Supabase failures do not silently fall back to demo data. Admin routes fail closed through session plus database-backed `admin_profiles` authorization. Each client deployment is paired with its own Supabase project; multi-tenant concerns are deferred.

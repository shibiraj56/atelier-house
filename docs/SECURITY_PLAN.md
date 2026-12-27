# Security plan

No secrets are committed. Only publishable Supabase credentials may be exposed to the browser; service-role keys belong only in trusted server environments. Phase 03 implements email/password Auth foundations, explicit active-admin authorization, RLS, restrictive Storage policies, image MIME/size restrictions, audit immutability and server-enforced role checks. Demo deployments carry `noindex` metadata and headers.

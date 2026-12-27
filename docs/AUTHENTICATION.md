# Authentication

Admin authentication uses Supabase email/password Auth. There is no public signup route. `/admin/login` validates credentials and renders configuration, invalid-credential and loading states. `/admin/*` is guarded by a session plus an active `admin_profiles` row; suspended or ordinary users receive access denied.

The browser uses the Supabase public client. Supabase browser sessions are not HttpOnly cookie sessions; they are managed by the Supabase Auth client and therefore inherit the usual XSS/storage considerations. Keep the frontend free of service-role keys, use CSP/security headers at deployment, and treat all database RLS as authoritative.

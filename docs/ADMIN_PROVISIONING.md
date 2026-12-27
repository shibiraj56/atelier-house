# Administrator provisioning

Provision administrators through a trusted operator using the Supabase dashboard or server-side Admin API, then insert an explicit `admin_profiles` row with `owner` or `editor` and `active` status. Do not create a public signup flow, hardcode credentials, or expose the service-role key to Vite.

The database prevents self role/status changes and blocks removal, suspension or demotion of the last active owner. Password recovery is a foundation note in the login UI and should be connected to the approved production redirect configuration later.

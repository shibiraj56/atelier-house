# Admin Dashboard

The admin area is available under `/admin` only after the scoped Supabase Auth and active administrator profile checks succeed. The overview reads product, availability, category, collection and banner counts from the database and lists recent products and permitted audit activity. It intentionally does not display invented sales, visitor or revenue statistics.

The sidebar is responsive, includes storefront preview and logout, and shows the current administrator role. Editors cannot use owner-only settings or staff operations; database RLS remains authoritative.

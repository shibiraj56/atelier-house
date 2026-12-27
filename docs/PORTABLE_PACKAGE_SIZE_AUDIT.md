# Portable Package Size Audit

The Phase 6 package before Phase 7 was 302,106,101 bytes. The final Phase 7 package is 302,103,434 bytes. Its SHA-256 is `c1a23e5f9072289e4e45f2aa0a6d30f21738483540e215dc9c2a579ab789e782`.

The package contains only:

- Bundled Windows Node runtime.
- Compiled `dist` JavaScript and CSS.
- Required optimized WebP photographs and responsive variants.
- Launcher scripts and local HTTP server.
- User documentation, backup folder and license notices.

It excludes development `node_modules`, source maps, Git history, Supabase credentials, test evidence and image-generation working files. The largest components are the bundled runtime and the required photography set. No accepted photograph or responsive variant is removed.

# Phase 03.2 JavaScript bundle analysis

Evidence was generated with Vite 7.3.8 and `rollup-plugin-visualizer` into `tests/evidence/bundle-stats.html`. Lighthouse network evidence is saved in `tests/evidence/phase032-lighthouse/`.

## Production build composition

| Chunk                    | Uncompressed |      Gzip | Initial route?         |
| ------------------------ | -----------: | --------: | ---------------------- |
| `index-*.js`             |    323.34 kB | 103.35 kB | Yes                    |
| `home-page-*.js`         |     11.60 kB |   4.23 kB | Yes                    |
| `storefront-layout-*.js` |      6.69 kB |   2.13 kB | Yes                    |
| `utils-*.js`             |     30.09 kB |   9.26 kB | Yes                    |
| `schemas-*.js`           |     81.96 kB |  23.72 kB | Deferred               |
| `zod-*.js`               |     40.80 kB |  14.69 kB | Deferred               |
| `client-*.js`            |    229.57 kB |  60.65 kB | Admin/data source only |

The measured homepage request waterfall transferred 133.72 kB of JavaScript and CSS combined resources, including 103.80 kB for the entry script. Supabase client, auth context, admin route, admin layout and admin pages were not requested by the public homepage.

## Dependency findings

- React and React DOM are in the entry because the app must mount the interactive storefront.
- React Router remains in the entry because routing is application-wide; the app does not use data loaders, but the stable data-router API is retained for direct-route and nested-route behavior.
- Supabase JS is deferred to the admin/data-source chunk.
- TanStack Query and Motion were removed because no current route uses them.
- Zod, React Hook Form and admin-only schemas are deferred.
- Lucide icons are split into small icon chunks rather than bundled as the entire icon library.

The data-router-to-declarative-router experiment reduced the generated entry to 269.61 kB but produced a worse mobile Lighthouse median and was reverted. Chunk size alone was therefore not treated as success.

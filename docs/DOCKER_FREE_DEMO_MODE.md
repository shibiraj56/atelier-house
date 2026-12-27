# Docker-Free Offline Demo Mode

Atelier House supports two explicit application modes. The default local mode is an offline demo and uses the bundled catalogue plus browser storage. Connected mode uses the existing Supabase architecture and does not fall back to demo data when Supabase is unavailable.

## Start the demo

From `D:/furniture`:

```powershell
pnpm install
pnpm dev
```

The demo uses `VITE_APP_MODE=demo` and `VITE_CATALOGUE_SOURCE=demo`. These are the existing defaults, so Docker, PostgreSQL, Supabase services and external APIs are not required. The browser should be opened at the Vite URL shown in the terminal.

Demo admin access is deliberately local-only:

- Email: `demo@atelier-house.local`
- Password: `demo-mode`

The login label identifies this as demo access. It is not production authentication and cannot authorize a connected Supabase operation.

## Local data and persistence

The demo repository stores catalogue changes in IndexedDB database `atelier-house-offline-demo`. Products, categories, collections, banners, public settings, audit entries and uploaded demo media remain available after reloads and browser restarts. The first visit seeds the database from the typed local catalogue; it does not overwrite an existing database.

The bundled photographs remain optimized WebP files referenced by normal paths. They are not embedded as Base64 JSON. Local image uploads are validated as images up to 5 MB and stored as browser Blobs. Browser object URLs are created only for local media use and should be revoked by the consuming view.

## Backup controls

Admin → Settings provides:

- Export demo data: downloads a validated JSON catalogue/settings backup.
- Import demo data: validates and replaces the demo catalogue state only.
- Download complete ZIP backup: includes catalogue/settings/audit JSON, uploaded WebP files,
  associations and SHA-256 integrity metadata.
- Restore ZIP backup: validates the archive and shows a summary before restoring local state.
- Reset demo data: requires explicit confirmation and restores the bundled demo seed.

Product editing supports local photograph upload, existing media selection, primary-image replacement,
gallery add/remove/reordering, previews and alternative text. Uploaded files accept JPEG, PNG and
WebP, validate dimensions, optimize to WebP and store as IndexedDB Blobs. The storefront resolves
Blob identifiers into temporary object URLs at runtime; object URLs are never stored as permanent
catalogue references. The JSON export remains intentionally binary-free.

Admin → Media provides local demo image upload. Clearing browser site data, private browsing storage,
storage quotas or browser profiles can remove the local demo database and uploaded images, so export
the complete ZIP backup before doing so.

## Security boundary

Offline demo access is a convenience for local demonstrations. It has no server-side authorization, does not provide production-grade authentication and must not be used for real customer or administrator data. Demo repository functions are selected only when both application mode and catalogue source are `demo`.

Connected mode continues to use Supabase Auth, PostgreSQL, Storage, Row Level Security, migrations and production admin workflows. A connected configuration does not silently use the demo repository. Production authorization and storage policies are unchanged by this feature.

## Production differences

Use connected mode with the existing Supabase environment variables and deployment configuration. Do not copy demo credentials or IndexedDB data into production. Phase 06 remains the production storage implementation, and the Phase 07 performance deferral remains in force.

## Verification

The unified offline command is:

```powershell
pnpm acceptance:offline
```

It runs formatting, lint, TypeScript, unit tests, photography verification, offline browser tests,
the production build and dependency audit without Docker or Supabase. Connected Phase 05.2.1
acceptance is separate and must not be marked PASS from offline tests.

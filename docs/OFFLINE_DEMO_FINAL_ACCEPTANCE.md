# Offline Demo Final Acceptance

This record covers the Docker-free Atelier House demo only. It does not certify the connected
Supabase admin workflow, Phase 05.2.1, or production authorization.

## Verification

Run:

```powershell
pnpm acceptance:offline
```

The command forces demo configuration and runs formatting, ESLint, TypeScript, unit tests,
`pnpm images:verify`, offline storefront/admin/image Playwright workflows, the production build and
the dependency audit. It does not require Docker, PostgreSQL or Supabase.

Two Playwright scenarios are intentionally skipped: the desktop-only navigation test is not run
under the mobile project, and the mobile six-width full-page visual evidence test is skipped because
Chromium cannot emit a full-page image above its 32,767-pixel bitmap limit. Mobile image rendering,
navigation and responsive overflow remain covered by passing tests.

## Required browser workflow

Use the demo administrator `demo@atelier-house.local` / `demo-mode`. Verify product creation and
editing, image upload and validation, existing-media selection, primary replacement, gallery
addition/removal/reordering, cancel-before-save behavior, storefront synchronization, refresh and
logout/login persistence, ZIP export, isolated ZIP restoration, invalid-backup rejection, protected
bundled images and explicit demo reset. Confirm no Supabase network requests occur.

## Photography baseline

The retained bundled baseline is 100 unique product photographs, 12 category covers, 10 collection
covers, 3 homepage banners, 12 lifestyle photographs, 137 distinct originals and 530 responsive
variants, with zero duplicate primary assignments and zero broken references.

## Security and status

Demo authentication is browser-local convenience access, not production security. Connected mode
continues to require Supabase Auth, RLS, Storage and the existing production configuration. Offline
acceptance never changes remote Supabase resources. Preserve the Phase 03.2 performance deferral.

Mark PASS only after `pnpm acceptance:offline` returns exit code 0 and the complete browser workflow
has been observed. Do not use offline evidence to mark connected Phase 05.2.1 PASS.

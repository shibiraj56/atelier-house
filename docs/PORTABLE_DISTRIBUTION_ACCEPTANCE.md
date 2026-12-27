# Portable Distribution Acceptance

## Acceptance result

The portable acceptance command verifies the extracted package outside the development workspace, starts the bundled runtime, checks the loopback status endpoint, exercises storefront/admin/SPA fallback routes, checks traversal rejection, and confirms that development-only files are absent.

Run:

```text
pnpm build:portable
pnpm acceptance:portable
```

The archive is `portable/Atelier-House-Portable-Windows-x64.zip`; its checksum is written to the adjacent `.sha256` file.

Current archive size: 302,108,547 bytes. The checksum generated for this build is recorded in `portable/Atelier-House-Portable-Windows-x64.zip.sha256`.

## Security boundaries

- Server host is fixed to `127.0.0.1`.
- Port is fixed to 4173; the launcher does not silently choose another port.
- SPA fallback serves only the packaged `dist/index.html`.
- Traversal paths and arbitrary filesystem paths are rejected.
- HTML and status responses are `no-store`; bundled assets use immutable caching.
- Every response carries a demo noindex header.
- Only the launcher-owned PID may be stopped.
- No remote Supabase resource is modified or initialized.

Native `.exe` generation and clean-machine testing on a separate Windows computer are limitations of this workspace. The provided `.cmd` launcher is the supported portable entry point.

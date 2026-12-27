# Hosted Demo Acceptance

## Readiness

The project is prepared for a GitHub/Vercel demo deployment but has not been pushed or deployed by this phase. Connected production acceptance remains separate and is not marked PASS.

## Required local checks

```powershell
pnpm acceptance:offline
pnpm performance:offline
pnpm images:verify
pnpm build
pnpm acceptance:portable
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm audit --audit-level high
```

The final offline baseline is 100 products, 137 distinct original photographs, 530 responsive variants, zero duplicate primary assignments and zero broken references. The accepted performance baseline is mobile Performance 98, desktop Performance 100, mobile LCP 2,338 ms, mobile TBT 90 ms and mobile CLS 0.

## Deployment checks

After a Vercel deployment, verify direct navigation and refresh for storefront and admin routes, responsive English/Tamil rendering, WebP image responses, product image selection, product edits, IndexedDB persistence, backup export/import and reset confirmation. Confirm that two separate browser profiles have isolated demo catalogues and that no Supabase request occurs with the demo variables.

Check that `dist/` contains the required public photographs and responsive variants but does not contain `portable/`, the Windows Node runtime or the portable ZIP. The portable Windows package remains preserved locally and is distributed separately.

## Security and limitations

The hosted demo is noindex and clearly labelled as an interactive demonstration. Browser-local admin access is not production security. No private customer data or real business records are included. A real deployment requiring Supabase must use explicit connected configuration, Supabase Auth, Storage and RLS with production secrets managed outside the client bundle. Never expose a service-role key.

Phase 03.2 historical performance deferral and connected acceptance boundaries remain preserved. No Docker, remote Supabase modification, paid resource or public deployment is part of this preparation phase.

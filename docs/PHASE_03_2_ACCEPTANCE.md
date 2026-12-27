# Phase 03.2 acceptance closure

## Overall status

**FAIL — regression, security and bundle-separation goals pass, but the required Lighthouse performance and TBT medians remain unmet.** No remote Supabase project was changed and no Phase 04 functionality was started.

## Performance acceptance

| Metric                 | Mobile median | Desktop median |   Target | Result |
| ---------------------- | ------------: | -------------: | -------: | ------ |
| Lighthouse Performance |            81 |             87 |  90 / 95 | FAIL   |
| LCP                    |       2.426 s |        0.670 s |  <=2.5 s | PASS   |
| CLS                    |             0 |              0 |    <=0.1 | PASS   |
| TBT                    |        681 ms |         316 ms | <=200 ms | FAIL   |
| Accessibility          |           100 |            100 |     >=95 | PASS   |
| Best Practices         |            96 |             96 |     >=95 | PASS   |

The initial entry bundle is now 323.34 kB (103.35 kB gzip), down from 446.38 kB (139.77 kB gzip). The homepage chunk is 11.60 kB (4.23 kB gzip). The retained architecture avoids requesting Supabase/Auth/admin chunks on the public homepage.

## Regression results

- Authentication browser suite: 10/10 passed.
- Security matrix: 34/34 passed.
- Database integrity: 12/12 passed.
- Unit tests: 6/6 passed.
- Storefront E2E: 13 passed, 1 platform-specific desktop navigation skip.
- ESLint, TypeScript, formatting and frozen dependency installation: passed.
- Production build: passed.
- Dependency audit: zero known vulnerabilities, including zero high/critical.
- SEO: 54 because the intentional demo `noindex` directive remains enabled.

## Data and infrastructure

The retained local database was not reset or destroyed. Migration status, seed counts, RLS and Storage behavior were verified in place. Local Supabase was stopped after verification. No paid resources, remote projects or public deployments were created.

## Phase 04 readiness

The Phase 03 database, authentication and security foundation is regression-safe. Phase 04 should not begin automatically because the Phase 03.2 performance acceptance gate remains FAIL. The next performance step should be a deliberate shared-entry/router reduction or approved demo-shell prerender experiment, followed by the same six-run Lighthouse methodology.

Repeatable engineering checks:

```powershell
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm db:integrity
pnpm security:phase03
pnpm test:e2e --reporter=line
pnpm exec playwright test tests/e2e/admin-auth.spec.ts --workers=1
pnpm audit --audit-level high
```

For Lighthouse, start `pnpm preview --host 127.0.0.1` and run three default mobile Lighthouse runs plus three `--preset=desktop` runs against `http://127.0.0.1:4173/`, saving JSON files under `tests/evidence/phase032-lighthouse/`.

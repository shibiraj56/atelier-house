# Controlled performance deferral

## Decision

The project owner explicitly approves continuing development with the Phase 03.2 Lighthouse performance gate unresolved. This is a controlled deferral, not a pass or a change to the acceptance criteria.

Phase 03.2 remains **FAIL** for performance acceptance. Its original measurements and targets remain unchanged.

## Accepted Phase 03 areas

The following Phase 03 functionality is accepted independently of the deferred performance gate:

- Authentication browser suite: 10/10 passed.
- RLS and Storage security matrix: 34/34 passed.
- Database integrity: 12/12 passed.
- Unit tests: 6/6 passed.
- Storefront E2E: 13 passed with one documented platform-specific skip.
- Production build, formatting, ESLint, TypeScript and frozen dependency installation passed.
- Dependency audit has zero known vulnerabilities.
- Existing JavaScript optimizations remain preserved.

## Deferred performance evidence

The final Phase 03.2 three-run medians remain:

| Metric                 |  Mobile | Desktop | Required target |
| ---------------------- | ------: | ------: | --------------: |
| Lighthouse Performance |      81 |      87 |     >=90 / >=95 |
| LCP                    | 2.426 s | 0.670 s |         <=2.5 s |
| CLS                    |       0 |       0 |           <=0.1 |
| TBT                    |  681 ms |  316 ms |        <=200 ms |
| Accessibility          |     100 |     100 |            >=95 |
| Best Practices         |      96 |      96 |            >=95 |

The outstanding requirements are Lighthouse Performance and TBT. The targets are preserved exactly and are not being lowered. LCP, CLS, Accessibility and Best Practices already meet their targets.

## Phase 07 requirements

Phase 07 must:

1. Profile the production build before further changes.
2. Monitor performance regressions during implementation and record bundle, main-thread and Lighthouse evidence.
3. Run at least three comparable mobile and three comparable desktop Lighthouse measurements.
4. Verify mobile Performance >=90 and desktop Performance >=95.
5. Verify mobile and desktop TBT <=200 ms.
6. Preserve LCP <=2.5 s, CLS <=0.1, Accessibility >=95 and Best Practices >=95.
7. Re-run authentication, RLS, Storage, database integrity, unit and storefront regression suites.
8. Complete final performance acceptance before any production deployment or handover.

## Risks carried forward

- The shared React/React Router entry still produces substantial mobile execution work.
- Lighthouse mobile TBT remains materially above target and varies between runs.
- The storefront still uses CSS placeholder visuals, so real-image loading performance is not yet measured.
- Subsequent phases could regress the current 323.34 kB entry bundle or add main-thread work without monitoring.

## Readiness

Phase 04 readiness is **APPROVED WITH PERFORMANCE DEFERRAL**. This approval does not mark Phase 03.2 as PASS, does not authorize production deployment, and does not change the requirement for final performance acceptance in Phase 07.

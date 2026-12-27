# Performance Acceptance

## Current decision: FAIL

The Phase 4 performance acceptance criteria are not satisfied.

- Mobile performance: **86 / target ≥90**
- Desktop performance: **100 / target ≥95**
- Mobile LCP: **2,776 ms / target ≤2,500 ms**
- Desktop LCP: **621 ms / target ≤2,500 ms**
- Mobile TBT: **394 ms / target ≤200 ms**
- Desktop TBT: **14 ms / target ≤200 ms**
- Mobile and desktop CLS: **0 / target ≤0.1**
- Mobile and desktop accessibility: **100 / target ≥95**
- Mobile and desktop best practices: **96 / target ≥95**

The FAIL is based on fresh three-run Lighthouse medians from the production preview. It is not a functional, authentication, database, RLS or storage-security acceptance result. Phase 03.2's original performance failure remains preserved, and outstanding performance acceptance is deferred to Phase 07 without changing targets.

Run the check with:

```text
pnpm performance:offline
```

The command writes machine-readable reports and exits nonzero while mandatory targets fail.

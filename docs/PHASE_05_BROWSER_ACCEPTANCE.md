# Phase 05 Browser Acceptance

## Actual test inventory

Playwright lists 34 test cases across three files and two projects:

- `admin-auth.spec.ts`: 5 tests per project, 10 total.
- `admin-content.spec.ts`: 5 tests per project, 10 total.
- `smoke.spec.ts`: 7 tests per project, 14 total.

The desktop instance of `mobile navigation opens and closes accessibly` is intentionally skipped by its own `test.skip` guard because the mobile project executes the same test. It is not an unexplained skip. The last demo storefront run recorded 13 passed and 1 intentional skip. The connected admin run recorded 20/20 passed.

## Closure limitation

The new `phase0521-evidence.spec.ts` suite was added for six-width connected admin screenshots and axe checks, but the local Supabase/Docker runtime became unavailable before it could execute. It is not counted as passed evidence.

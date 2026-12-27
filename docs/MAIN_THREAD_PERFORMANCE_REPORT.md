# Phase 03.2 main-thread performance report

## Profiling evidence

The final retained implementation was measured with Lighthouse 13.9.1 against the Vite production preview using the installed Playwright Chromium 1260 executable. Three mobile and three desktop runs were collected under Lighthouse defaults; no scoring weights or throttling were disabled.

Final individual results:

| Run       | Performance |     FCP |     LCP |      TBT | CLS |
| --------- | ----------: | ------: | ------: | -------: | --: |
| Mobile 1  |          72 | 0.761 s | 2.439 s | 1,460 ms |   0 |
| Mobile 2  |          81 | 0.752 s | 2.366 s |   681 ms |   0 |
| Mobile 3  |          94 | 0.810 s | 2.426 s |   229 ms |   0 |
| Desktop 1 |          97 | 0.202 s | 0.540 s |   154 ms |   0 |
| Desktop 2 |          87 | 0.262 s | 0.670 s |   316 ms |   0 |
| Desktop 3 |          87 | 0.260 s | 0.671 s |   316 ms |   0 |

Medians:

- Mobile: Performance 81, FCP 0.761 s, LCP 2.426 s, TBT 681 ms, CLS 0.
- Desktop: Performance 87, FCP 0.260 s, LCP 0.670 s, TBT 316 ms, CLS 0.
- Accessibility 100, Best Practices 96, SEO 54.

## Root causes

The median mobile trace shows:

- 1.9 s main-thread activity;
- 539 ms script evaluation;
- 519 ms style/layout;
- a 116 ms and 103 ms entry-script long task;
- approximately 55 kB of unused entry JavaScript according to Lighthouse;
- unattributed browser work that varied materially between runs.

The remaining app-attributable bottleneck is the shared React/React Router entry and storefront shell. The hero route itself is small; image work is not measurable because the storefront intentionally uses CSS placeholder visuals. The desktop trace has low application script time, but two of three runs still exceeded the 200 ms TBT target.

## Optimizations retained

- AuthProvider and admin authorization are now mounted only beneath `/admin`.
- Storefront layout, admin boundary, admin guard and admin pages are lazy-loaded.
- Supabase JS remains deferred.
- TanStack Query and Motion were removed because they were unused.
- Homepage animations and render-blocking remote font CSS were removed.
- The visualizer report and Lighthouse JSON evidence are saved under `tests/evidence/`.

The performance target is not met. The next justified optimization would require reducing the shared router/runtime footprint or introducing a carefully tested static/prerendered demo shell; neither was introduced automatically in Phase 03.2.

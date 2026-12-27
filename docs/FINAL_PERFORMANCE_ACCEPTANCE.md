# Final Performance Acceptance

## PASS

Fresh production-preview Lighthouse medians from three mobile and three desktop homepage runs:

| Metric              |   Mobile | Desktop |                                    Target |
| ------------------- | -------: | ------: | ----------------------------------------: |
| Performance         |       98 |     100 |                                 ≥90 / ≥95 |
| LCP                 | 2,338 ms |  579 ms |                                 ≤2,500 ms |
| TBT                 |    90 ms |    0 ms |                                   ≤200 ms |
| CLS                 |        0 |       0 |                                      ≤0.1 |
| Accessibility       |      100 |     100 |                                       ≥95 |
| Best Practices      |       96 |      96 |                                       ≥95 |
| SEO                 |       58 |      58 | Report separately; demo noindex preserved |
| JavaScript transfer |   141 kB |  145 kB |                             Informational |
| Requests            |       23 |      39 |                             Informational |

Evidence is in `tests/evidence/performance/` and `tests/evidence/performance-phase04-summary.json`. The benchmark used the bundled Playwright Chromium executable, Lighthouse 13.9.1, production Vite build, local preview on loopback, Lighthouse mobile and desktop presets, and three runs per configuration. No target was lowered; earlier failed samples remain in the evidence history.

Phase 03.2's historical failure remains recorded separately; this final offline performance acceptance does not change connected Supabase or Phase 05.2.1 acceptance. Earlier final-suite samples measured mobile TBT above 200 ms; those failed samples remain in the generated evidence history. The final optimized build and complete acceptance command passed with the median recorded above.

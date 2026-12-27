# Offline Demo Performance Baseline

Captured against a fresh Vite production build served by `pnpm preview` on `127.0.0.1`. Lighthouse ran three homepage measurements for each form factor; the values below are medians of the three runs. The earlier incomplete Lighthouse report was excluded because it contained only the performance category.

## Baseline medians

| Metric              |   Mobile | Desktop |                                        Target |
| ------------------- | -------: | ------: | --------------------------------------------: |
| Performance         |       86 |     100 |                                     ≥90 / ≥95 |
| Accessibility       |      100 |     100 |                                           ≥95 |
| Best Practices      |       96 |      96 |                                           ≥95 |
| SEO                 |       58 |      58 | Reported separately; noindex policy preserved |
| LCP                 | 2,776 ms |  621 ms |                                     ≤2,500 ms |
| TBT                 |   394 ms |   14 ms |                                       ≤200 ms |
| CLS                 |        0 |       0 |                                          ≤0.1 |
| FCP                 |   770 ms |  218 ms |                                 Informational |
| Speed Index         | 1,270 ms |  496 ms |                                 Informational |
| JavaScript transfer |   227 kB |  227 kB |                                 Informational |
| Requests            |       29 |      38 |                                 Informational |

Evidence is retained in `tests/evidence/performance/` and summarized in `tests/evidence/performance-phase04-summary.json`.

## Interpretation

Desktop meets the mandatory thresholds. Mobile fails the performance score, LCP and TBT thresholds. The result is a genuine FAIL and is not a reason to reduce the Phase 03.2 or Phase 07 targets.

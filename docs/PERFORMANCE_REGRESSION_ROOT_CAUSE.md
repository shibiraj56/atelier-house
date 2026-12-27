# Performance Regression Root Cause

## Confirmed causes

The Phase 5 regression was reproduced with Lighthouse traces and bundle evidence. Three concrete issues contributed:

1. The catalogue source statically imported the Supabase repository in demo mode. This caused the Supabase client dependency graph to remain reachable from the public application even though no remote request was made.
2. The lightweight demo store rebuilt the 100-product seed for multiple homepage reads when IndexedDB was not yet initialized. Initialization is now one-time, persistent and concurrency-safe.
3. The homepage statically imported and rendered lower catalogue sections before they were near the viewport. Lower-only cards and section headings are now lazy chunks, and lower sections mount through an intersection observer. The hero is kept eager, preloaded and given high fetch priority.

The runtime environment also showed measurable run-to-run variance. The earlier 63/3,877 ms/1,363 ms Phase 5 result is retained historically; it was not replaced. After the fixes, a fresh three-run median passed the mandatory thresholds.

## Evidence

The final trace shows the public homepage JavaScript transfer at approximately 141 kB, down from the Phase 5 regression measurement of approximately 230 kB. The final Lighthouse median is mobile Performance 98, LCP 2,338 ms, TBT 90 ms and CLS 0. Desktop is Performance 100, LCP 579 ms, TBT 0 ms and CLS 0. Earlier final-suite samples measured mobile TBT above 200 ms; those failed samples remain in evidence, while the final optimized build passed the complete acceptance command.

No required feature was removed, no image quality was reduced, and no Supabase resource was changed.

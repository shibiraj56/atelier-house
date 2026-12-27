# Offline Demo Phase 7 — Final Performance Recovery and Client Demo Acceptance

## Status: PASS

Phase 7 final acceptance passed on the local offline demonstration path. The production-preview benchmark used three mobile and three desktop Lighthouse runs after the performance recovery changes.

### Accepted results

- Mobile: Performance 98, LCP 2,338 ms, TBT 90 ms, CLS 0, Accessibility 100, Best Practices 96.
- Desktop: Performance 100, LCP 579 ms, TBT 0 ms, CLS 0, Accessibility 100, Best Practices 96.
- Photography: 100/100 products, 12/12 category covers, 10/10 collection covers, 3/3 banners and 12/12 lifestyle photographs.
- Image integrity: 137 distinct originals, 530 responsive variants, zero duplicate primary assignments and zero broken image references.
- Offline functional acceptance: storefront, demo admin, persistence, media, backup, WhatsApp enquiry and SEO/noindex checks passed; two documented visual checks remain intentional skips.
- Portable acceptance: the extracted Windows package passed outside the development workspace.

### Recovery work

The public demo path now keeps Supabase repository code out of the demo critical path, initializes the IndexedDB demo catalogue once, preloads the hero image, and defers lower-fold catalogue data and components until they approach the viewport. The original Phase 03.2 performance failure and the Phase 5 regression remain preserved in their historical documents and evidence.

### Boundaries and remaining limitations

This is offline demo acceptance. It does not mark connected Supabase or Phase 05.2.1 acceptance, and it does not alter the Phase 07 performance history. No remote Supabase resources were modified, Docker was not required, and nothing was deployed publicly. The supported portable launcher is `Atelier House Launcher.cmd`; native executable generation and clean-machine Windows installation testing were not available and are not claimed.

The complete orchestration command is:

```text
pnpm acceptance:demo-final
```

Evidence is stored under `tests/evidence/`, including the passing three-run summary and preceding failed samples. The final portable archive is `portable/Atelier-House-Portable-Windows-x64.zip` with SHA-256 `c1a23e5f9072289e4e45f2aa0a6d30f21738483540e215dc9c2a579ab789e782`.

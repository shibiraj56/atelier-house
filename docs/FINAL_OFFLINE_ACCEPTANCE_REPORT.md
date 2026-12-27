# Final Offline Acceptance Report

## Status: PASS

Final offline demonstration acceptance is orchestrated by:

```text
pnpm acceptance:demo-final
```

The command returns exit code 0 only after offline functional acceptance, photography verification, mandatory performance targets, portable build and extracted-package acceptance, formatting, ESLint and TypeScript all pass.

Accepted evidence:

- 100 unique product photographs.
- 12 category, 10 collection, 3 banner and 12 lifestyle photographs.
- 137 distinct originals and 530 responsive variants.
- Zero duplicate primary assignments and zero broken image references.
- Offline Playwright, admin, storefront, image-rendering, WhatsApp and SEO coverage passed; two existing visual tests remain intentional skips because of the documented Chromium bitmap limit and project-specific mobile navigation split.
- Final mobile Lighthouse: Performance 98, LCP 2,338 ms, TBT 90 ms, CLS 0.
- Final desktop Lighthouse: Performance 100, LCP 579 ms, TBT 0 ms, CLS 0.
- Portable package extracted and tested outside the development workspace.
- Final portable archive: 302,103,434 bytes; SHA-256 `c1a23e5f9072289e4e45f2aa0a6d30f21738483540e215dc9c2a579ab789e782`.

The supported portable launcher remains `Atelier House Launcher.cmd`. Native executable generation and independent clean-machine Windows installation testing remain unavailable limitations and are not claimed as completed. Remote Supabase resources were not modified, Docker was not started, and connected Phase 05.2.1 acceptance remains separate.

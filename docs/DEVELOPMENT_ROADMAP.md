# Development roadmap

1. Foundation and architecture (this phase)
2. Premium storefront UI/UX
3. Supabase schema, Auth, RLS and Storage security foundation (this phase)
4. Dynamic product catalogue
5. Admin dashboard
6. Image optimization and media management
7. WhatsApp enquiries, SEO and performance
8. Security hardening and comprehensive testing
9. Vercel deployment and client handover

Phase 03.2 remains FAIL only for its deferred Lighthouse performance/TBT gate. Functional, authentication, database and security acceptance is complete. Phase 04 readiness is **APPROVED WITH PERFORMANCE DEFERRAL**; subsequent phases must monitor performance regressions, and Phase 07 must complete final performance acceptance before production deployment.

Phase 05.1 remains **FAIL / NOT READY FOR PASS**. Collection membership transactions and homepage banner CRUD were added, but the remaining security, browser, synchronization, accessibility and concurrency evidence is documented in `PHASE_05_1_ACCEPTANCE.md`. Phase 03.2 remains FAIL and its Lighthouse/TBT targets remain deferred to Phase 07.

The Phase 05 catalogue expansion is implemented as a demo-content increment: 100 products, 12 categories, 10 collections and three demo banners are available, while distinct licensed-photo coverage remains an explicit shortfall. This does not mark Phase 05 or Phase 05.1 as PASS.

## Phase 04 readiness

Phase 04 is **IMPLEMENTED — ACCEPTED WITH PERFORMANCE DEFERRAL**. The dynamic catalogue contract, explicit demo/Supabase source selection, public projection, server-side query semantics and acceptance checks are documented in `PHASE_04_ACCEPTANCE.md`. Phase 03.2 remains FAIL for its original Lighthouse performance/TBT targets; those targets are unchanged and require Phase 07 verification. Performance regression monitoring is mandatory in every subsequent phase, and final performance acceptance is required before production deployment.

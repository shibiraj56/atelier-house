# Catalogue Cache Strategy

The lightweight `use-catalogue` resource cache deduplicates identical requests by a stable query key and keeps successful results for 30 seconds. Components guard against stale responses after unmount or query changes. Retry re-runs the same request. There is no mutation cache and no admin CRUD cache in Phase 04.

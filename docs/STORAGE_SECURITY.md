# Storage security

`private-media` is non-public and `public-media` is intentionally public. Both buckets enforce 5 MB limits and image MIME types (`jpeg`, `png`, `webp`, `avif`). Anonymous users can only read the public bucket; active administrators can upload, replace and delete. Draft assets stay private until an explicit metadata/bucket publication workflow is completed.

Unpublishing a public object cannot guarantee immediate cache invalidation. Referenced database media is protected by foreign keys. Full upload UI, replacement transactions and orphan reconciliation remain future work.

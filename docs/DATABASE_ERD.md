# Database ERD

```mermaid
erDiagram
  auth_users ||--o| admin_profiles : provisions
  auth_users ||--o{ media_assets : creates
  auth_users ||--o{ audit_events : acts
  categories ||--o{ products : contains
  products ||--o{ product_images : has
  media_assets ||--o{ product_images : supplies
  collections ||--o{ collection_products : includes
  products ||--o{ collection_products : appears_in
  media_assets ||--o{ categories : illustrates
  media_assets ||--o{ collections : covers
  media_assets ||--o{ homepage_banners : illustrates
```

Each furniture client uses a separate deployment and Supabase project. Multi-tenant identifiers are intentionally absent from this single-business model; a future platform migration would add tenant ownership at the database boundary and revisit every RLS policy.

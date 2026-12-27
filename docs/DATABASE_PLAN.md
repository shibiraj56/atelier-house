# Database plan

Planned tables: `admin_profiles`, `categories`, `products`, `product_images`, `collections`, `collection_products`, `homepage_banners`, `media_assets`, `site_settings`, and `audit_events`. All primary keys are UUIDs; slugs are unique; products use draft/published/archived states; prices are non-negative and discount price cannot exceed regular price.

Relationships: categories contain products; products have product images; collections join products through collection_products; admin profiles create audit events.

RLS will allow anonymous reads only for published public content. Authenticated users receive no admin rights by default; explicit admin profile authorization is required. Deletion will be restricted where references exist. Migrations are deferred.

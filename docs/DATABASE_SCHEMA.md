# Database schema

The migration creates 10 application tables: `admin_profiles`, `categories`, `products`, `media_assets`, `product_images`, `collections`, `collection_products`, `homepage_banners`, `site_settings` and `audit_events`.

Enums constrain roles, admin status, content status, availability, price visibility and media status. UUID keys, unique slugs/SKUs, numeric price checks, schedule checks, timestamp triggers, foreign keys and a partial unique index for one primary product image are defined in `supabase/migrations/20261226000100_phase03_foundation.sql`.

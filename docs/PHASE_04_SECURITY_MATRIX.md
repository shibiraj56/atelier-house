# Phase 04 Public Catalogue Security Matrix

| Surface                | Public rule                                                              | Implementation                                  |
| ---------------------- | ------------------------------------------------------------------------ | ----------------------------------------------- |
| Products               | Published products only; request-quote prices are null                   | RLS plus `public_catalogue_products` projection |
| Categories/collections | Published rows only                                                      | Existing RLS policies                           |
| Banners/settings       | Published/current banners and `is_public=true` settings                  | Existing RLS policies                           |
| Media                  | Only published `public-media` is public                                  | Existing media RLS and storage policies         |
| Credentials            | Publishable key only in browser                                          | No service-role key in source or build          |
| HTML/URLs              | Text is rendered as text; CTA URLs remain constrained by database checks | React text rendering and schema constraints     |

Phase 04 does not add admin CRUD, uploads, checkout, messaging, or remote migrations.

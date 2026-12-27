-- Phase 04 public projection: published rows only and no numeric prices for request-quote items.
create or replace view public.public_catalogue_products as
select p.id, p.category_id, c.slug as category_slug, c.name as category_name,
  p.name, p.slug, p.sku, p.short_description, p.description,
  case when p.price_visibility = 'visible' then p.regular_price else null end as regular_price,
  case when p.price_visibility = 'visible' then p.sale_price else null end as sale_price,
  p.currency, p.price_visibility, p.material, p.colour, p.dimensions, p.care_instructions,
  p.availability, p.customization_available, p.is_featured, p.is_new_arrival, p.status,
  p.display_order, p.published_at,
  coalesce(p.sale_price, p.regular_price, 0) as effective_price,
  lower(concat_ws(' ', p.name, p.short_description, p.description, p.material, p.colour)) as search_text
from public.products p
join public.categories c on c.id = p.category_id
where p.status = 'published' and c.status = 'published';
grant select on public.public_catalogue_products to anon, authenticated;

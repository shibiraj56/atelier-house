-- Phase 03: single-business furniture catalogue, authorization and storage foundation.
create extension if not exists pgcrypto;

create type public.admin_role as enum ('owner', 'editor');
create type public.admin_status as enum ('active', 'suspended');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.product_availability as enum ('in_stock', 'out_of_stock', 'made_to_order');
create type public.price_visibility as enum ('visible', 'request_quote');
create type public.media_status as enum ('draft', 'published', 'archived');

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = timezone('utc', now()); return new; end;
$$;

create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete restrict,
  display_name text not null check (char_length(trim(display_name)) between 1 and 120),
  role public.admin_role not null default 'editor',
  status public.admin_status not null default 'active',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket_name text not null check (bucket_name in ('private-media', 'public-media')),
  object_path text not null check (char_length(trim(object_path)) > 0),
  original_filename text not null check (char_length(trim(original_filename)) between 1 and 255),
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'image/avif')),
  file_size_bytes bigint not null check (file_size_bytes between 1 and 5242880),
  width integer check (width is null or width between 1 and 10000),
  height integer check (height is null or height between 1 and 10000),
  alt_text text not null check (char_length(trim(alt_text)) between 1 and 500),
  status public.media_status not null default 'draft',
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (bucket_name, object_path)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  image_asset_id uuid references public.media_assets(id) on delete restrict,
  status public.content_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null check (char_length(trim(name)) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  sku text not null unique check (char_length(trim(sku)) between 1 and 80),
  short_description text not null default '',
  description text not null default '',
  regular_price numeric(12,2) check (regular_price is null or regular_price >= 0),
  sale_price numeric(12,2) check (sale_price is null or sale_price >= 0),
  currency char(3) not null default 'INR' check (currency = upper(currency)),
  price_visibility public.price_visibility not null default 'visible',
  material text not null default '',
  colour text not null default '',
  dimensions text not null default '',
  care_instructions text not null default '',
  availability public.product_availability not null default 'made_to_order',
  customization_available boolean not null default false,
  is_featured boolean not null default false,
  is_new_arrival boolean not null default false,
  status public.content_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint products_sale_not_above_regular check (sale_price is null or regular_price is not null and sale_price <= regular_price),
  constraint products_published_has_date check (status <> 'published' or published_at is not null)
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  media_asset_id uuid not null references public.media_assets(id) on delete restrict,
  alt_text text not null check (char_length(trim(alt_text)) between 1 and 500),
  display_order integer not null default 0 check (display_order >= 0),
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (product_id, media_asset_id)
);
create unique index product_images_one_primary on public.product_images(product_id) where is_primary;

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  cover_asset_id uuid references public.media_assets(id) on delete restrict,
  status public.content_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.collection_products (
  collection_id uuid not null references public.collections(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  primary key (collection_id, product_id)
);

create table public.homepage_banners (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 1 and 160),
  subtitle text not null default '',
  desktop_asset_id uuid references public.media_assets(id) on delete restrict,
  mobile_asset_id uuid references public.media_assets(id) on delete restrict,
  cta_label text,
  cta_url text,
  status public.content_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint banner_schedule_valid check (ends_at is null or starts_at is null or ends_at > starts_at),
  constraint banner_cta_pair_valid check ((cta_label is null and cta_url is null) or (cta_label is not null and cta_url is not null and char_length(trim(cta_label)) between 1 and 80)),
  constraint banner_cta_url_valid check (cta_url is null or cta_url ~ '^(\/|https:\/\/|mailto:|tel:|https:\/\/wa\.me\/).*$')
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  brand_name text not null check (char_length(trim(brand_name)) between 1 and 160),
  brand_tagline text not null default '',
  business_description text not null default '',
  logo_asset_id uuid references public.media_assets(id) on delete restrict,
  business_phone text not null default '',
  whatsapp_number text not null default '',
  email_address text not null default '',
  business_address text not null default '',
  opening_hours text not null default '',
  social_links jsonb not null default '{}'::jsonb check (jsonb_typeof(social_links) = 'object'),
  seo_title text not null default '',
  seo_description text not null default '',
  enquiry_enabled boolean not null default false,
  is_public boolean not null default false,
  created_by uuid references auth.users(id) on delete restrict,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create unique index site_settings_singleton on public.site_settings ((true));

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references auth.users(id) on delete restrict,
  action text not null check (action ~ '^[a-z][a-z0-9_.-]{1,80}$'),
  entity_type text not null check (entity_type ~ '^[a-z][a-z0-9_.-]{1,80}$'),
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default timezone('utc', now())
);

create index products_public_order on public.products(status, display_order, published_at desc);
create index products_category_status on public.products(category_id, status, display_order);
create index categories_public_order on public.categories(status, display_order);
create index collections_public_order on public.collections(status, display_order);
create index product_images_product_order on public.product_images(product_id, display_order);
create index media_assets_status on public.media_assets(status, bucket_name);
create index audit_events_actor_created on public.audit_events(actor_id, created_at desc);

create trigger admin_profiles_updated_at before update on public.admin_profiles for each row execute function public.set_updated_at();
create trigger media_assets_updated_at before update on public.media_assets for each row execute function public.set_updated_at();
create trigger categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
create trigger products_updated_at before update on public.products for each row execute function public.set_updated_at();
create trigger product_images_updated_at before update on public.product_images for each row execute function public.set_updated_at();
create trigger collections_updated_at before update on public.collections for each row execute function public.set_updated_at();
create trigger banners_updated_at before update on public.homepage_banners for each row execute function public.set_updated_at();
create trigger settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

create or replace function public.is_active_admin(required_role public.admin_role default null)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.admin_profiles p where p.id = auth.uid() and p.status = 'active' and (required_role is null or p.role = required_role or p.role = 'owner'));
$$;
revoke all on function public.is_active_admin(public.admin_role) from public;
grant execute on function public.is_active_admin(public.admin_role) to authenticated;

create or replace function public.is_active_owner()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_active_admin('owner'::public.admin_role);
$$;
revoke all on function public.is_active_owner() from public;
grant execute on function public.is_active_owner() to authenticated;

create or replace function public.prevent_last_owner_change()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if (tg_op = 'DELETE' or new.status = 'suspended' or new.role <> 'owner') and old.role = 'owner' and old.status = 'active' then
    if not exists (select 1 from public.admin_profiles p where p.id <> old.id and p.role = 'owner' and p.status = 'active') then
      raise exception 'cannot remove the last active owner';
    end if;
  end if;
  return coalesce(new, old);
end;
$$;
create trigger protect_last_owner before update or delete on public.admin_profiles for each row execute function public.prevent_last_owner_change();

create or replace function public.prevent_editor_privilege_escalation()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() = old.id and (new.role <> old.role or new.status <> old.status) then raise exception 'administrators cannot change their own role or status'; end if;
  return new;
end;
$$;
create trigger prevent_self_escalation before update on public.admin_profiles for each row execute function public.prevent_editor_privilege_escalation();

alter table public.admin_profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.media_assets enable row level security;
alter table public.product_images enable row level security;
alter table public.collections enable row level security;
alter table public.collection_products enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.site_settings enable row level security;
alter table public.audit_events enable row level security;

create policy admin_profiles_self_read on public.admin_profiles for select to authenticated using (id = auth.uid());
create policy admin_profiles_owner_manage on public.admin_profiles for all to authenticated using (public.is_active_owner()) with check (public.is_active_owner());

create policy categories_public_read on public.categories for select to anon, authenticated using (status = 'published');
create policy categories_admin_read on public.categories for select to authenticated using (public.is_active_admin());
create policy categories_editor_write on public.categories for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy products_public_read on public.products for select to anon, authenticated using (status = 'published');
create policy products_admin_read on public.products for select to authenticated using (public.is_active_admin());
create policy products_editor_write on public.products for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy media_public_read on public.media_assets for select to anon, authenticated using (bucket_name = 'public-media' and status = 'published');
create policy media_admin_read on public.media_assets for select to authenticated using (public.is_active_admin());
create policy media_admin_write on public.media_assets for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy product_images_public_read on public.product_images for select to anon, authenticated using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published') and exists (select 1 from public.media_assets m where m.id = media_asset_id and m.bucket_name = 'public-media' and m.status = 'published'));
create policy product_images_admin_read on public.product_images for select to authenticated using (public.is_active_admin());
create policy product_images_admin_write on public.product_images for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy collections_public_read on public.collections for select to anon, authenticated using (status = 'published');
create policy collections_admin_read on public.collections for select to authenticated using (public.is_active_admin());
create policy collections_editor_write on public.collections for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());
create policy collection_products_public_read on public.collection_products for select to anon, authenticated using (exists (select 1 from public.collections c join public.products p on p.id = product_id where c.id = collection_id and c.status = 'published' and p.status = 'published'));
create policy collection_products_admin_read on public.collection_products for select to authenticated using (public.is_active_admin());
create policy collection_products_editor_write on public.collection_products for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy banners_public_read on public.homepage_banners for select to anon, authenticated using (status = 'published' and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now()));
create policy banners_admin_read on public.homepage_banners for select to authenticated using (public.is_active_admin());
create policy banners_editor_write on public.homepage_banners for all to authenticated using (public.is_active_admin()) with check (public.is_active_admin());

create policy settings_public_read on public.site_settings for select to anon, authenticated using (is_public = true);
create policy settings_admin_read on public.site_settings for select to authenticated using (public.is_active_admin());
create policy settings_owner_write on public.site_settings for all to authenticated using (public.is_active_owner()) with check (public.is_active_owner());

create policy audit_admin_insert on public.audit_events for insert to authenticated with check (public.is_active_admin() and actor_id = auth.uid());
create policy audit_admin_read on public.audit_events for select to authenticated using (public.is_active_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('private-media', 'private-media', false, 5242880, array['image/jpeg','image/png','image/webp','image/avif']::text[]), ('public-media', 'public-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif']::text[]) on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy storage_public_read on storage.objects for select to anon, authenticated using (bucket_id = 'public-media');
create policy storage_admin_private_read on storage.objects for select to authenticated using (bucket_id = 'private-media' and public.is_active_admin());
create policy storage_admin_upload on storage.objects for insert to authenticated with check (bucket_id in ('private-media','public-media') and public.is_active_admin());
create policy storage_admin_update on storage.objects for update to authenticated using (bucket_id in ('private-media','public-media') and public.is_active_admin()) with check (bucket_id in ('private-media','public-media') and public.is_active_admin());
create policy storage_admin_delete on storage.objects for delete to authenticated using (bucket_id in ('private-media','public-media') and public.is_active_admin());

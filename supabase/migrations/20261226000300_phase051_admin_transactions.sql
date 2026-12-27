-- Phase 05.1 transactional collection membership replacement.
create or replace function public.admin_replace_collection_products(
  p_collection_id uuid,
  p_product_ids uuid[],
  p_expected_updated_at timestamptz
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  distinct_count integer;
begin
  if auth.uid() is null or not public.is_active_admin() then
    raise exception 'active administrator required';
  end if;
  if not exists (select 1 from public.collections where id = p_collection_id) then
    raise exception 'collection not found';
  end if;
  select count(distinct value) into distinct_count from unnest(coalesce(p_product_ids, '{}'::uuid[])) as value;
  if distinct_count <> coalesce(array_length(p_product_ids, 1), 0) then
    raise exception 'duplicate collection membership';
  end if;
  update public.collections set updated_at = timezone('utc', now())
    where id = p_collection_id and updated_at = p_expected_updated_at;
  if not found then
    raise exception 'collection changed since it was loaded';
  end if;
  delete from public.collection_products where collection_id = p_collection_id;
  insert into public.collection_products (collection_id, product_id, display_order)
  select p_collection_id, value, ordinality - 1
  from unnest(coalesce(p_product_ids, '{}'::uuid[])) with ordinality;
  insert into public.audit_events (actor_id, action, entity_type, entity_id, metadata)
    values (auth.uid(), 'collection.membership.updated', 'collection', p_collection_id,
      jsonb_build_object('product_count', coalesce(array_length(p_product_ids, 1), 0)));
end;
$$;
revoke all on function public.admin_replace_collection_products(uuid, uuid[], timestamptz) from public;
grant execute on function public.admin_replace_collection_products(uuid, uuid[], timestamptz) to authenticated;

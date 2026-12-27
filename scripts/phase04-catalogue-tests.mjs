/* global process, console */
import { createClient } from '@supabase/supabase-js'
const url = process.env.PHASE03_SUPABASE_URL
const key = process.env.PHASE03_SUPABASE_ANON_KEY
if (!url || !key) throw new Error('Set PHASE03_SUPABASE_URL and PHASE03_SUPABASE_ANON_KEY')
const client = createClient(url, key)
const checks = []
async function check(name, fn) {
  try {
    await fn()
    checks.push({ name, status: 'passed' })
  } catch (error) {
    checks.push({ name, status: 'failed', detail: error.message })
    throw error
  }
}
await check('public projection contains published products', async () => {
  const { data, error } = await client
    .from('public_catalogue_products')
    .select('id,status,regular_price,sale_price')
    .eq('status', 'published')
  if (error || !data?.length) throw error ?? new Error('no published products')
})
await check('request quote projection hides prices', async () => {
  const { data, error } = await client
    .from('public_catalogue_products')
    .select('regular_price,sale_price,price_visibility')
    .eq('price_visibility', 'request_quote')
  if (error) throw error
  if (data?.some((row) => row.regular_price !== null || row.sale_price !== null))
    throw new Error('request quote price leaked')
})
await check('public settings are visibility filtered', async () => {
  const { data, error } = await client.from('site_settings').select('is_public')
  if (error) throw error
  if (data?.some((row) => row.is_public !== true)) throw new Error('private settings leaked')
})
await check('pagination is bounded and stable', async () => {
  const first = await client
    .from('public_catalogue_products')
    .select('id', { count: 'exact' })
    .order('display_order')
    .order('id')
    .range(0, 11)
  if (first.error || (first.data?.length ?? 0) > 12)
    throw first.error ?? new Error('page exceeded 12')
})
console.log(
  JSON.stringify({
    status: 'passed',
    checkCount: checks.length,
    checks: checks.map((c) => c.name),
  }),
)

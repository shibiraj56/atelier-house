/* global process, console */
import { createClient } from '@supabase/supabase-js'

const url = process.env.PHASE03_SUPABASE_URL
const anonKey = process.env.PHASE03_SUPABASE_ANON_KEY
const serviceRoleKey = process.env.PHASE03_SUPABASE_SERVICE_ROLE_KEY
if (!url || !anonKey || !serviceRoleKey)
  throw new Error(
    'Set PHASE03_SUPABASE_URL, PHASE03_SUPABASE_ANON_KEY and PHASE03_SUPABASE_SERVICE_ROLE_KEY',
  )

const admin = createClient(url, serviceRoleKey, { auth: { persistSession: false } })
const anon = createClient(url, anonKey, { auth: { persistSession: false } })
const checks = []
const check = (name, condition, detail = '') => {
  if (!condition) throw new Error(`${name} failed${detail ? `: ${detail}` : ''}`)
  checks.push(name)
}
const read = async (table, columns = '*') => {
  const { data, error } = await admin.from(table).select(columns)
  if (error) throw error
  return data ?? []
}

const [categories, products, collections, relations, settings, bucketResult] = await Promise.all([
  read('categories', 'id,status'),
  read('products', 'id,category_id,status,published_at'),
  read('collections', 'id,status'),
  read('collection_products', 'collection_id,product_id'),
  read('site_settings', 'id,is_public'),
  admin.storage.listBuckets(),
])
if (bucketResult.error) throw bucketResult.error
const buckets = bucketResult.data ?? []
check('seed has six categories', categories.length === 6)
check(
  'seed has eighteen published products',
  products.filter((row) => row.status === 'published').length === 18,
)
check(
  'seed has one draft and one archived product',
  products.filter((row) => row.status === 'draft').length === 1 &&
    products.filter((row) => row.status === 'archived').length === 1,
)
check(
  'published products have publication timestamps',
  products.filter((row) => row.status === 'published').every((row) => row.published_at),
)
check(
  'all products reference an existing category',
  products.every((row) => categories.some((category) => category.id === row.category_id)),
)
check('seed has three collections', collections.length === 3)
check('seed has nine collection relations', relations.length === 9)
check(
  'collection relations reference existing rows',
  relations.every(
    (row) =>
      collections.some((item) => item.id === row.collection_id) &&
      products.some((item) => item.id === row.product_id),
  ),
)
check('site settings has one singleton row', settings.length === 1)
check(
  'storage buckets have private and public media',
  buckets.some((row) => row.id === 'private-media' && !row.public) &&
    buckets.some((row) => row.id === 'public-media' && row.public),
)
check(
  'storage buckets enforce five megabytes',
  buckets
    .filter((row) => ['private-media', 'public-media'].includes(row.id))
    .every((row) => Number(row.file_size_limit) === 5242880),
)

const { data: publicProducts, error: publicError } = await anon.from('products').select('status')
check(
  'anonymous product view is publication-safe',
  !publicError &&
    publicProducts?.length === 18 &&
    publicProducts.every((row) => row.status === 'published'),
)

console.log(JSON.stringify({ status: 'passed', checkCount: checks.length, checks }))

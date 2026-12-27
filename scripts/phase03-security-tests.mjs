/* global process, console, Blob */
import { createClient } from '@supabase/supabase-js'

const url = process.env.PHASE03_SUPABASE_URL
const anonKey = process.env.PHASE03_SUPABASE_ANON_KEY
const serviceRoleKey = process.env.PHASE03_SUPABASE_SERVICE_ROLE_KEY
if (!url || !anonKey || !serviceRoleKey)
  throw new Error(
    'Set PHASE03_SUPABASE_URL, PHASE03_SUPABASE_ANON_KEY and PHASE03_SUPABASE_SERVICE_ROLE_KEY',
  )

const admin = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const anon = createClient(url, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const unique = Date.now().toString()
const editorEmail = `phase03-editor-${unique}@example.test`
const suspendedEmail = `phase03-suspended-${unique}@example.test`
const ownerEmail = `phase03-owner-${unique}@example.test`
const ordinaryEmail = `phase03-ordinary-${unique}@example.test`
const password = 'Phase03-Test-Password-Only'
const checks = []
const check = (name, condition, detail = '') => {
  if (!condition) throw new Error(`${name} failed${detail ? `: ${detail}` : ''}`)
  checks.push(name)
}
const errorStatus = (error) => Boolean(error)
const existingUsers = await admin.auth.admin.listUsers({ perPage: 1000 })
const staleUsers = existingUsers.data.users.filter(
  (item) =>
    item.email?.startsWith('phase03-editor-') ||
    item.email?.startsWith('phase03-suspended-') ||
    item.email?.startsWith('phase03-owner-') ||
    item.email?.startsWith('phase03-ordinary-'),
)
if (staleUsers.length)
  await admin
    .from('admin_profiles')
    .delete()
    .in(
      'id',
      staleUsers.map((user) => user.id),
    )
for (const user of staleUsers) await admin.auth.admin.deleteUser(user.id)
const { data: publicProducts, error: publicProductsError } = await anon
  .from('products')
  .select('slug,status')
check(
  'anonymous can read published products',
  !publicProductsError && publicProducts?.length === 18,
)
check(
  'anonymous cannot read draft products',
  !publicProducts?.some((row) => row.status === 'draft'),
)
check(
  'anonymous cannot read archived products',
  !publicProducts?.some((row) => row.status === 'archived'),
)
const { data: adminRows } = await anon.from('admin_profiles').select('id')
check('anonymous cannot read admin profiles', !adminRows || adminRows.length === 0)
const { error: anonymousInsertError } = await anon.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Unauthorized',
  slug: `unauthorized-${unique}`,
  sku: `UNAUTH-${unique}`,
  status: 'draft',
})
check('anonymous cannot create products', errorStatus(anonymousInsertError))
const { data: privateObjects, error: privateListError } = await anon.storage
  .from('private-media')
  .list()
check(
  'anonymous cannot list private media',
  errorStatus(privateListError) || !privateObjects || privateObjects.length === 0,
)

const createUser = async (email) => {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })
  if (error || !data.user) throw error ?? new Error('user creation failed')
  return data.user
}
const owner = await createUser(ownerEmail)
const editor = await createUser(editorEmail)
const suspended = await createUser(suspendedEmail)
const ordinary = await createUser(ordinaryEmail)
await admin.from('admin_profiles').insert([
  { id: owner.id, display_name: 'Local Owner', role: 'owner', status: 'active' },
  { id: editor.id, display_name: 'Local Editor', role: 'editor', status: 'active' },
  { id: suspended.id, display_name: 'Local Suspended', role: 'editor', status: 'suspended' },
])
const { data: orphanedDiagnosticProfiles } = await admin
  .from('admin_profiles')
  .select('id')
  .in('display_name', [
    'Diag Owner',
    'Diag Suspended',
    'Local Owner',
    'Local Editor',
    'Local Suspended',
    'Browser Owner',
    'Browser Suspended',
  ])
if (orphanedDiagnosticProfiles?.length)
  for (const profile of orphanedDiagnosticProfiles)
    if (![owner.id, editor.id, suspended.id].includes(profile.id))
      await admin.from('admin_profiles').delete().eq('id', profile.id)
const signIn = async (email) => {
  const client = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data, error } = await client.auth.signInWithPassword({ email, password })
  if (error || !data.session) throw error ?? new Error('sign in failed')
  return client
}
const editorClient = await signIn(editorEmail)
const { data: editorProducts, error: editorReadError } = await editorClient
  .from('products')
  .select('status')
check(
  'active editor can read management data',
  !editorReadError && editorProducts?.some((row) => row.status === 'draft'),
)
const { error: editorEscalationError } = await editorClient
  .from('admin_profiles')
  .update({ role: 'owner' })
  .eq('id', editor.id)
const { data: editorAfterEscalation } = await admin
  .from('admin_profiles')
  .select('role')
  .eq('id', editor.id)
  .maybeSingle()
check(
  'editor cannot escalate own role',
  errorStatus(editorEscalationError) || editorAfterEscalation?.role === 'editor',
)
const { data: editorCreated, error: editorCreateError } = await editorClient
  .from('products')
  .insert({
    category_id: '10000000-0000-0000-0000-000000000001',
    name: 'Editor Fixture',
    slug: `editor-fixture-${unique}`,
    sku: `EDITOR-${unique}`,
    status: 'draft',
  })
  .select('id')
  .single()
check('active editor can create content', !editorCreateError && Boolean(editorCreated?.id))
if (editorCreated?.id) {
  const { error: editorDeleteError } = await editorClient
    .from('products')
    .delete()
    .eq('id', editorCreated.id)
  check('active editor can remove content fixture', !editorDeleteError)
}
const { error: duplicateSlugError } = await editorClient.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Duplicate Slug',
  slug: 'marlow-sofa',
  sku: `DUPSLUG-${unique}`,
  status: 'draft',
})
check('duplicate product slugs are rejected', errorStatus(duplicateSlugError))
const { error: duplicateSkuError } = await editorClient.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Duplicate SKU',
  slug: `duplicate-sku-${unique}`,
  sku: 'AH-MARL',
  status: 'draft',
})
check('duplicate SKUs are rejected', errorStatus(duplicateSkuError))
const { error: invalidForeignKeyError } = await editorClient.from('products').insert({
  category_id: '99999999-9999-9999-9999-999999999999',
  name: 'Invalid FK',
  slug: `invalid-fk-${unique}`,
  sku: `FK-${unique}`,
  status: 'draft',
})
check('invalid foreign keys are rejected', errorStatus(invalidForeignKeyError))
const { error: invalidPriceError } = await editorClient.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Invalid Price',
  slug: `invalid-price-${unique}`,
  sku: `INVALID-${unique}`,
  regular_price: -1,
  status: 'draft',
})
check('invalid prices are rejected', errorStatus(invalidPriceError))

const suspendedClient = await signIn(suspendedEmail)
const { error: suspendedError } = await suspendedClient.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Suspended',
  slug: `suspended-${unique}`,
  sku: `SUSP-${unique}`,
  status: 'draft',
})
check('suspended administrator cannot create products', errorStatus(suspendedError))
const { error: suspendedStorageError } = await suspendedClient.storage
  .from('private-media')
  .upload(`security-tests/${unique}.png`, new Blob(['test'], { type: 'image/png' }), {
    contentType: 'image/png',
  })
check('suspended administrator cannot upload media', errorStatus(suspendedStorageError))
const { data: settingsBeforeSuspended } = await admin
  .from('site_settings')
  .select('brand_tagline')
  .eq('id', '40000000-0000-0000-0000-000000000001')
  .maybeSingle()
const { error: suspendedSettingsError } = await suspendedClient
  .from('site_settings')
  .update({ brand_tagline: 'Unauthorized suspended update' })
  .eq('id', '40000000-0000-0000-0000-000000000001')
const { data: settingsAfterSuspended } = await admin
  .from('site_settings')
  .select('brand_tagline')
  .eq('id', '40000000-0000-0000-0000-000000000001')
  .maybeSingle()
check(
  'suspended administrator cannot manage site settings',
  errorStatus(suspendedSettingsError) ||
    settingsAfterSuspended?.brand_tagline === settingsBeforeSuspended?.brand_tagline,
)

const ordinaryClient = await signIn(ordinaryEmail)
const { error: ordinaryInsertError } = await ordinaryClient.from('products').insert({
  category_id: '10000000-0000-0000-0000-000000000001',
  name: 'Ordinary User',
  slug: `ordinary-${unique}`,
  sku: `ORD-${unique}`,
  status: 'draft',
})
check('authenticated non-admin cannot manage content', errorStatus(ordinaryInsertError))
const { error: ordinaryStorageError } = await ordinaryClient.storage
  .from('private-media')
  .upload(`security-tests/ordinary-${unique}.png`, new Blob(['test'], { type: 'image/png' }), {
    contentType: 'image/png',
  })
check('authenticated non-admin cannot upload media', errorStatus(ordinaryStorageError))
const { data: ordinaryProfileRows } = await ordinaryClient.from('admin_profiles').select('id')
check('authenticated non-admin cannot read admin profiles', !ordinaryProfileRows?.length)

const ownerClient = await signIn(ownerEmail)
const { error: ownerSettingsError } = await ownerClient
  .from('site_settings')
  .update({ brand_tagline: 'Temporary security test' })
  .eq('id', '40000000-0000-0000-0000-000000000001')
check('active owner can manage site settings', !ownerSettingsError)
await ownerClient
  .from('site_settings')
  .update({ brand_tagline: 'Furniture for considered living.' })
  .eq('id', '40000000-0000-0000-0000-000000000001')
const { error: ownerProfileCreateError } = await ownerClient.from('admin_profiles').insert({
  id: ordinary.id,
  display_name: 'Temporary Provisioned Editor',
  role: 'editor',
  status: 'active',
})
check('active owner can provision an administrator', !ownerProfileCreateError)
if (!ownerProfileCreateError)
  await ownerClient.from('admin_profiles').delete().eq('id', ordinary.id)
const { error: lastOwnerUpdateError } = await ownerClient
  .from('admin_profiles')
  .update({ status: 'suspended' })
  .eq('id', owner.id)
const { data: ownerAfterUpdate } = await admin
  .from('admin_profiles')
  .select('status,role')
  .eq('id', owner.id)
  .maybeSingle()
check(
  'last active owner cannot suspend self',
  errorStatus(lastOwnerUpdateError) ||
    (ownerAfterUpdate?.status === 'active' && ownerAfterUpdate.role === 'owner'),
)
const { error: lastOwnerDeleteError } = await ownerClient
  .from('admin_profiles')
  .delete()
  .eq('id', owner.id)
const { data: ownerAfterDelete } = await admin
  .from('admin_profiles')
  .select('id')
  .eq('id', owner.id)
  .maybeSingle()
check(
  'last active owner cannot be deleted',
  errorStatus(lastOwnerDeleteError) || Boolean(ownerAfterDelete?.id),
)
await ownerClient
  .from('site_settings')
  .update({ is_public: false })
  .eq('id', '40000000-0000-0000-0000-000000000001')
const { data: hiddenSettings } = await anon
  .from('site_settings')
  .select('id')
  .eq('id', '40000000-0000-0000-0000-000000000001')
check('anonymous cannot read sensitive settings', !hiddenSettings?.length)
await ownerClient
  .from('site_settings')
  .update({ is_public: true })
  .eq('id', '40000000-0000-0000-0000-000000000001')
const objectPath = `security-tests/${unique}.png`
const { error: ownerUploadError } = await ownerClient.storage
  .from('private-media')
  .upload(objectPath, new Blob(['test'], { type: 'image/png' }), { contentType: 'image/png' })
check('active owner can upload permitted media', !ownerUploadError, ownerUploadError?.message)
const { data: anonPrivateObjects } = await anon.storage.from('private-media').list('security-tests')
check(
  'anonymous cannot access uploaded private media',
  !anonPrivateObjects?.some((item) => item.name === `${unique}.png`),
)
await ownerClient.storage.from('private-media').remove([objectPath])
const publicObjectPath = `security-tests/public-${unique}.png`
const { error: publicUploadError } = await ownerClient.storage
  .from('public-media')
  .upload(publicObjectPath, new Blob(['test'], { type: 'image/png' }), { contentType: 'image/png' })
check('authorized administrator can publish media', !publicUploadError)
const { data: publicDownload, error: publicDownloadError } = await anon.storage
  .from('public-media')
  .download(publicObjectPath)
check('published media is publicly accessible', !publicDownloadError && Boolean(publicDownload))
await ownerClient.storage.from('public-media').remove([publicObjectPath])
const { error: badTypeError } = await ownerClient.storage
  .from('private-media')
  .upload(`security-tests/bad-${unique}.txt`, new Blob(['not an image'], { type: 'text/plain' }), {
    contentType: 'text/plain',
  })
check('invalid storage MIME types are rejected', errorStatus(badTypeError))

const mediaOne = await ownerClient
  .from('media_assets')
  .insert({
    bucket_name: 'private-media',
    object_path: `security-tests/ref-${unique}-one.png`,
    original_filename: 'one.png',
    mime_type: 'image/png',
    file_size_bytes: 4,
    alt_text: 'Security fixture one',
    status: 'draft',
    created_by: owner.id,
  })
  .select('id')
  .single()
const mediaTwo = await ownerClient
  .from('media_assets')
  .insert({
    bucket_name: 'private-media',
    object_path: `security-tests/ref-${unique}-two.png`,
    original_filename: 'two.png',
    mime_type: 'image/png',
    file_size_bytes: 4,
    alt_text: 'Security fixture two',
    status: 'draft',
    created_by: owner.id,
  })
  .select('id')
  .single()
if (mediaOne.data?.id && mediaTwo.data?.id) {
  const firstImage = await ownerClient
    .from('product_images')
    .insert({
      product_id: '20000000-0000-0000-0000-000000000001',
      media_asset_id: mediaOne.data.id,
      alt_text: 'Primary fixture one',
      is_primary: true,
    })
    .select('id')
    .single()
  const { error: duplicatePrimaryError } = await ownerClient.from('product_images').insert({
    product_id: '20000000-0000-0000-0000-000000000001',
    media_asset_id: mediaTwo.data.id,
    alt_text: 'Primary fixture two',
    is_primary: true,
  })
  check('duplicate primary product images are rejected', errorStatus(duplicatePrimaryError))
  const { error: referencedMediaDeleteError } = await ownerClient
    .from('media_assets')
    .delete()
    .eq('id', mediaOne.data.id)
  check('referenced media deletion is restricted', errorStatus(referencedMediaDeleteError))
  if (firstImage.data?.id)
    await ownerClient.from('product_images').delete().eq('id', firstImage.data.id)
  await ownerClient.from('media_assets').delete().in('id', [mediaOne.data.id, mediaTwo.data.id])
}
const { data: auditFixture, error: auditInsertError } = await editorClient
  .from('audit_events')
  .insert({
    actor_id: editor.id,
    action: 'security.test',
    entity_type: 'test',
    metadata: { fixture: true },
  })
  .select('id')
  .single()
check(
  'active administrators can append audit events',
  !auditInsertError && Boolean(auditFixture?.id),
)
if (auditFixture?.id) {
  const { error: auditUpdateError } = await editorClient
    .from('audit_events')
    .update({ action: 'security.changed' })
    .eq('id', auditFixture.id)
  const { data: auditAfterUpdate } = await admin
    .from('audit_events')
    .select('action')
    .eq('id', auditFixture.id)
    .maybeSingle()
  check(
    'audit events cannot be modified',
    errorStatus(auditUpdateError) || auditAfterUpdate?.action === 'security.test',
  )
  await admin.from('audit_events').delete().eq('id', auditFixture.id)
}

await admin.from('admin_profiles').delete().in('id', [editor.id, suspended.id])
await admin.auth.admin.deleteUser(owner.id)
await admin.auth.admin.deleteUser(editor.id)
await admin.auth.admin.deleteUser(suspended.id)
await admin.auth.admin.deleteUser(ordinary.id)
console.log(JSON.stringify({ status: 'passed', checkCount: checks.length, checks }))

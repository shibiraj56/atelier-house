/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { AdminBannersPage as DedicatedAdminBannersPage } from './admin-banners-page'
import { useAuth } from '@/features/auth/auth-context'
import { env } from '@/config/env'
import { AdminEmpty, AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
import {
  getSettings,
  listAudit,
  listBanners,
  listCategories,
  listCollections,
  listMedia,
  listStaff,
  saveCategory,
  saveSettings,
  updateStaff,
} from '@/features/admin/admin-repository'
import {
  exportDemoBackup,
  exportDemoBackupArchive,
  inspectDemoBackupArchive,
  importDemoBackup,
  resetDemoData,
  restoreDemoBackupArchive,
  saveDemoMedia,
} from '@/features/admin/demo-admin-repository'
import { safeExternalUrl, validateWhatsAppNumber } from '@/features/enquiries/whatsapp'

export function AdminCategoriesPage() {
  const { profile } = useAuth()
  const result = useAdminResource(listCategories)
  const [editing, setEditing] = useState<any>(null)
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const open = (item?: any) => {
    setEditing(item ?? null)
    setName(item?.name ?? '')
    setSlug(item?.slug ?? '')
    setDescription(item?.description ?? '')
  }
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!profile) return
    try {
      await saveCategory(
        {
          name,
          slug,
          description,
          status: editing?.status ?? 'draft',
          display_order: editing?.display_order ?? 0,
        },
        profile.id,
        editing?.id,
      )
      setEditing(null)
      result.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save category.')
    }
  }
  return (
    <AdminPage
      eyebrow="Catalogue"
      title="Categories"
      actions={
        <button
          onClick={() => open()}
          className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white"
        >
          New category
        </button>
      }
    >
      {error && <AdminError message={error} />}
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="border border-walnut/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-walnut/10 bg-beige/20 text-xs uppercase tracking-[.12em] text-charcoal/50">
              <tr>
                <th className="px-5 py-4">Category</th>
                <th>Status</th>
                <th>Products</th>
                <th />
              </tr>
            </thead>
            <tbody className="divide-y divide-walnut/10">
              {(result.data ?? []).map((item: any) => (
                <tr key={item.id}>
                  <td className="px-5 py-4">
                    <p className="text-walnut">{item.name}</p>
                    <p className="text-xs text-charcoal/45">{item.slug}</p>
                  </td>
                  <td>{item.status}</td>
                  <td>{item.products?.[0]?.count ?? 0}</td>
                  <td className="px-5">
                    <button className="underline" onClick={() => open(item)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/30 p-5">
          <form onSubmit={submit} className="w-full max-w-lg space-y-4 bg-ivory p-7">
            <h2 className="font-display text-3xl text-walnut">
              {editing?.id ? 'Edit category' : 'New category'}
            </h2>
            <label className="field-label">
              Name
              <input
                className="field-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="field-label">
              Slug
              <input
                className="field-input"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              />
            </label>
            <label className="field-label">
              Description
              <textarea
                className="field-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
            <div className="flex justify-end gap-3">
              <button type="button" className="underline" onClick={() => setEditing(null)}>
                Cancel
              </button>
              <button className="bg-walnut px-4 py-2 text-xs uppercase tracking-[.14em] text-white">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminPage>
  )
}

export function AdminCollectionsPage() {
  const result = useAdminResource(listCollections)
  return (
    <AdminPage
      eyebrow="Catalogue"
      title="Collections"
      description="Review the curated product groupings used by the storefront."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {result.loading ? (
          <AdminLoading />
        ) : result.error ? (
          <AdminError message={result.error} retry={result.reload} />
        ) : (
          (result.data ?? []).map((item: any) => (
            <article key={item.id} className="border border-walnut/10 bg-white p-6">
              <p className="text-xs uppercase tracking-[.13em] text-charcoal/45">{item.status}</p>
              <h2 className="mt-3 font-display text-3xl text-walnut">{item.name}</h2>
              <p className="mt-2 text-sm text-charcoal/60">{item.description}</p>
              <p className="mt-5 text-xs text-charcoal/50">
                {item.collection_products?.length ?? 0} selected products
              </p>
            </article>
          ))
        )}
      </div>
    </AdminPage>
  )
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function LegacyAdminBannersPage() {
  const result = useAdminResource(listBanners)
  return (
    <AdminPage
      eyebrow="Homepage"
      title="Banners"
      description="Existing banner records are shown here. Binary media selection remains read-only until Phase 06."
    >
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="grid gap-4">
          {(result.data ?? []).map((item: any) => (
            <article key={item.id} className="border border-walnut/10 bg-white p-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[.13em] text-charcoal/45">
                    {item.status}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-walnut">{item.title}</h2>
                </div>
                <span className="text-sm text-charcoal/50">Order {item.display_order}</span>
              </div>
              <p className="mt-3 text-sm text-charcoal/65">{item.subtitle}</p>
              {item.cta_url && (
                <p className="mt-3 text-xs text-charcoal/50">
                  CTA: {item.cta_label} → {item.cta_url}
                </p>
              )}
            </article>
          ))}
          {!(result.data ?? []).length && (
            <AdminEmpty>No homepage banners have been created.</AdminEmpty>
          )}
        </div>
      )}
    </AdminPage>
  )
}

export function AdminSettingsPage() {
  const { profile } = useAuth()
  const result = useAdminResource(getSettings)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [values, setValues] = useState<any>({})
  const demoMode = env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
  const update = (key: string, value: string | boolean) =>
    setValues((current: any) => ({ ...current, [key]: value }))
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!profile || !result.data) return
    const whatsappError = validateWhatsAppNumber(
      values.whatsapp_number ?? result.data.whatsapp_number,
    )
    if (whatsappError && (values.whatsapp_available ?? result.data.whatsapp_available)) {
      setError(whatsappError)
      return
    }
    for (const key of ['google_maps_url', 'instagram_url', 'facebook_url', 'website_url']) {
      const value = values[key] ?? result.data[key]
      if (value && !safeExternalUrl(value)) {
        setError(`${key.replaceAll('_', ' ')} must be a valid http(s) URL.`)
        return
      }
    }
    try {
      const payload = demoMode
        ? values
        : Object.fromEntries(
            Object.entries(values).filter(([key]) =>
              [
                'brand_name',
                'brand_tagline',
                'email_address',
                'business_phone',
                'business_address',
                'opening_hours',
                'seo_title',
                'seo_description',
                'business_description',
                'whatsapp_number',
                'is_public',
              ].includes(key),
            ),
          )
      await saveSettings(result.data.id, payload, profile.id)
      setMessage('Settings saved after database confirmation.')
      result.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save settings.')
    }
  }
  const downloadBackup = async () => {
    const blob = new Blob([await exportDemoBackup()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'atelier-house-demo-backup.json'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Demo data backup downloaded.')
  }
  const importBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      await importDemoBackup(JSON.parse(await file.text()))
      setMessage('Demo backup imported. Reloading the catalogue.')
      window.location.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not import the demo backup.')
    }
  }
  const downloadCompleteBackup = async () => {
    const blob = await exportDemoBackupArchive()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'atelier-house-demo-backup.zip'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Complete demo backup downloaded.')
  }
  const importCompleteBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const summary = await inspectDemoBackupArchive(file)
      if (
        !window.confirm(
          `Restore ${summary.products} products and ${summary.media} uploaded images?`,
        )
      )
        return
      await restoreDemoBackupArchive(file)
      setMessage('Complete demo backup restored. Reloading the catalogue.')
      window.location.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not restore the demo backup.')
    }
  }
  if (result.loading)
    return (
      <AdminPage eyebrow="Website" title="Public settings">
        <AdminLoading />
      </AdminPage>
    )
  const current = { ...result.data, ...values }
  return (
    <AdminPage
      eyebrow="Website"
      title="Public settings"
      description="These values are visible on the public website when the setting is marked public. WhatsApp opens only after a customer chooses the enquiry action."
    >
      {error && <AdminError message={error} />}
      {message && (
        <p className="mb-5 border border-green-900/20 bg-green-50 p-4 text-sm text-green-950">
          {message}
        </p>
      )}
      <form
        onSubmit={save}
        className="grid gap-5 border border-walnut/10 bg-white p-6 md:grid-cols-2"
      >
        {[
          ['brand_name', 'Brand name'],
          ['brand_tagline', 'Tagline'],
          ['email_address', 'Email'],
          ['business_phone', 'Business phone'],
          ['business_address', 'Address'],
          ['opening_hours', 'Opening hours'],
          ['seo_title', 'SEO title'],
          ['seo_description', 'SEO description'],
          ['whatsapp_number', 'WhatsApp number (international format)'],
          ['default_enquiry_message', 'Default enquiry message'],
          ['google_maps_url', 'Google Maps directions URL'],
          ['instagram_url', 'Instagram URL'],
          ['facebook_url', 'Facebook URL'],
          ['website_url', 'Website URL'],
        ].map(([key, label]) => (
          <label key={key} className="field-label">
            {label}
            <input
              className="field-input"
              type={key.includes('url') ? 'url' : key.includes('number') ? 'tel' : 'text'}
              value={current[key] ?? ''}
              onChange={(e) => update(key, e.target.value)}
            />
          </label>
        ))}
        <label className="text-sm md:col-span-2">
          <input
            type="checkbox"
            checked={Boolean(current.whatsapp_available)}
            onChange={(e) => update('whatsapp_available', e.target.checked)}
          />{' '}
          <span className="ml-2">Enable WhatsApp enquiry actions</span>
        </label>
        <label className="field-label md:col-span-2">
          Business description
          <textarea
            className="field-input"
            rows={5}
            value={current.business_description ?? ''}
            onChange={(e) => update('business_description', e.target.value)}
          />
        </label>
        {profile?.role === 'owner' && (
          <label className="text-sm md:col-span-2">
            <input
              type="checkbox"
              checked={Boolean(current.is_public)}
              onChange={(e) => update('is_public', e.target.checked)}
            />{' '}
            <span className="ml-2">Publish these settings publicly</span>
          </label>
        )}
        {profile?.role === 'owner' && (
          <button className="justify-self-start bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white">
            Save settings
          </button>
        )}
      </form>
      {demoMode && (
        <section className="mt-6 border border-dashed border-walnut/30 bg-sand/30 p-6">
          <p className="text-xs uppercase tracking-[.14em] text-walnut">Offline demo data</p>
          <p className="mt-2 text-sm text-charcoal/70">
            These controls affect this browser only. They never read or reset Supabase data.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="border border-walnut px-4 py-2 text-xs"
              onClick={downloadBackup}
            >
              Export demo data
            </button>
            <button
              type="button"
              className="border border-walnut px-4 py-2 text-xs"
              onClick={downloadCompleteBackup}
            >
              Download complete ZIP backup
            </button>
            <label className="cursor-pointer border border-walnut px-4 py-2 text-xs">
              Import demo data
              <input
                className="sr-only"
                type="file"
                accept="application/json"
                onChange={importBackup}
              />
            </label>
            <label className="cursor-pointer border border-walnut px-4 py-2 text-xs">
              Restore ZIP backup
              <input
                className="sr-only"
                type="file"
                accept=".zip,application/zip"
                onChange={importCompleteBackup}
              />
            </label>
            <button
              type="button"
              className="border border-red-800 px-4 py-2 text-xs text-red-900"
              onClick={async () => {
                if (
                  window.confirm('Reset all local demo changes? This cannot reset Supabase data.')
                ) {
                  await resetDemoData()
                  window.location.reload()
                }
              }}
            >
              Reset demo data
            </button>
          </div>
          <p className="mt-3 text-xs text-charcoal/50">
            Browser storage can be lost if site data is cleared.
          </p>
        </section>
      )}
    </AdminPage>
  )
}

export function AdminStaffPage() {
  const { profile } = useAuth()
  const result = useAdminResource(listStaff)
  if (profile?.role !== 'owner')
    return (
      <AdminPage eyebrow="Administration" title="Staff">
        <AdminError message="Only active owners can manage administrator profiles." />
      </AdminPage>
    )
  return (
    <AdminPage
      eyebrow="Administration"
      title="Staff"
      description="Suspension and role changes are enforced by database policies, including last-active-owner protection."
    >
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="border border-walnut/10 bg-white divide-y divide-walnut/10">
          {(result.data ?? []).map((item: any) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-walnut">{item.display_name}</p>
                <p className="text-xs text-charcoal/50">
                  {item.role} · {item.status}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  className="text-xs underline"
                  onClick={async () => {
                    await updateStaff(
                      item.id,
                      { status: item.status === 'active' ? 'suspended' : 'active' },
                      profile.id,
                    )
                    result.reload()
                  }}
                >
                  {item.status === 'active' ? 'Suspend' : 'Reactivate'}
                </button>
                <select
                  className="field-input py-2"
                  value={item.role}
                  onChange={async (e) => {
                    await updateStaff(
                      item.id,
                      { role: e.target.value as 'owner' | 'editor' },
                      profile.id,
                    )
                    result.reload()
                  }}
                >
                  <option value="editor">Editor</option>
                  <option value="owner">Owner</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminPage>
  )
}

export function AdminAuditPage() {
  const result = useAdminResource(() => listAudit(1))
  return (
    <AdminPage
      eyebrow="Governance"
      title="Audit activity"
      description="Immutable administrative activity, attributed by the authenticated identity."
    >
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="border border-walnut/10 bg-white divide-y divide-walnut/10">
          {(result.data?.items ?? []).map((item: any) => (
            <div key={item.id} className="grid gap-2 p-5 md:grid-cols-[1fr_1fr_14rem]">
              <p className="text-walnut">{item.action}</p>
              <p className="text-sm text-charcoal/60">
                {item.entity_type} · {item.entity_id ?? '—'}
              </p>
              <time className="text-xs text-charcoal/50">
                {new Date(item.created_at).toLocaleString()}
              </time>
            </div>
          ))}
          {!result.data?.items.length && <AdminEmpty>No audit activity found.</AdminEmpty>}
        </div>
      )}
    </AdminPage>
  )
}

export function AdminMediaPage() {
  const result = useAdminResource(listMedia)
  const demoMode = env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
  const [mediaError, setMediaError] = useState('')
  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      await saveDemoMedia(file, file.name)
      setMediaError('')
      result.reload()
    } catch (reason) {
      setMediaError(reason instanceof Error ? reason.message : 'Could not save the demo image.')
    }
  }
  return (
    <AdminPage
      eyebrow="Phase 06 preparation"
      title="Media library"
      description={
        demoMode
          ? 'Local demo media is stored in this browser and never reaches Supabase. Production uploads remain deferred to Phase 06.'
          : 'Read-only browsing of authorized media. Upload, compression, replacement and deletion are intentionally unavailable until Phase 06.'
      }
    >
      {demoMode && (
        <div className="mb-5 border border-dashed border-walnut/30 bg-sand/30 p-5">
          <label className="cursor-pointer text-xs uppercase tracking-[.14em] text-walnut">
            Add a local demo image (5 MB maximum)
            <input className="ml-4" type="file" accept="image/*" onChange={upload} />
          </label>
          {mediaError && <p className="mt-3 text-sm text-red-900">{mediaError}</p>}
        </div>
      )}
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(result.data ?? []).map((item: any) => (
            <article key={item.id} className="border border-walnut/10 bg-white p-5">
              <p className="truncate text-walnut">{item.original_filename}</p>
              <p className="mt-2 text-xs text-charcoal/50">
                {item.bucket_name} · {item.status}
              </p>
              <p className="mt-1 text-xs text-charcoal/50">
                {item.width ?? '—'} × {item.height ?? '—'} ·{' '}
                {Math.round(item.file_size_bytes / 1024)} KB
              </p>
              <p className="mt-3 text-sm text-charcoal/65">{item.alt_text}</p>
            </article>
          ))}
          {!(result.data ?? []).length && <AdminEmpty>No permitted media assets found.</AdminEmpty>}
        </div>
      )}
    </AdminPage>
  )
}

export function AdminContentRouter() {
  const { pathname } = useLocation()
  if (pathname.endsWith('/categories')) return <AdminCategoriesPage />
  if (pathname.endsWith('/collections')) return <AdminCollectionsPage />
  if (pathname.endsWith('/banners')) return <DedicatedAdminBannersPage />
  if (pathname.endsWith('/settings')) return <AdminSettingsPage />
  if (pathname.endsWith('/staff')) return <AdminStaffPage />
  if (pathname.endsWith('/audit')) return <AdminAuditPage />
  return <AdminMediaPage />
}

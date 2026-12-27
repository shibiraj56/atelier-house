/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'
import { useAuth } from '@/features/auth/auth-context'
import { listBanners, saveBanner } from '@/features/admin/admin-repository'
import { AdminEmpty, AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
import { z } from 'zod'
const bannerSchema = z
  .object({
    title: z.string().trim().min(1).max(160),
    subtitle: z.string(),
    cta_label: z.string().optional(),
    cta_url: z
      .string()
      .optional()
      .refine(
        (value) => !value || /^(\/|https:\/\/|mailto:|tel:)/.test(value),
        'Use an internal path or safe https, mailto or tel URL.',
      ),
    display_order: z.coerce.number().int().nonnegative(),
    status: z.enum(['draft', 'published', 'archived']),
    starts_at: z.string().optional(),
    ends_at: z.string().optional(),
  })
  .refine((value) => !value.starts_at || !value.ends_at || value.ends_at > value.starts_at, {
    path: ['ends_at'],
    message: 'End date must be after start date.',
  })
  .refine(
    (value) => (!value.cta_url && !value.cta_label) || Boolean(value.cta_url && value.cta_label),
    { path: ['cta_label'], message: 'CTA label and destination must be provided together.' },
  )
export function AdminBannersPage() {
  const { profile } = useAuth()
  const result = useAdminResource(listBanners)
  const [editing, setEditing] = useState<any>(null)
  const [values, setValues] = useState<any>({
    title: '',
    subtitle: '',
    cta_label: '',
    cta_url: '',
    display_order: 0,
    status: 'draft',
    starts_at: '',
    ends_at: '',
  })
  const [error, setError] = useState('')
  const open = (item?: any) => {
    setEditing(item ?? {})
    setValues({
      title: item?.title ?? '',
      subtitle: item?.subtitle ?? '',
      cta_label: item?.cta_label ?? '',
      cta_url: item?.cta_url ?? '',
      display_order: item?.display_order ?? 0,
      status: item?.status ?? 'draft',
      starts_at: item?.starts_at?.slice(0, 16) ?? '',
      ends_at: item?.ends_at?.slice(0, 16) ?? '',
    })
    setError('')
  }
  const update = (key: string, value: string) =>
    setValues((current: any) => ({ ...current, [key]: value }))
  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!profile) return
    const parsed = bannerSchema.safeParse(values)
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Check the banner fields.')
      return
    }
    try {
      await saveBanner(
        {
          ...parsed.data,
          starts_at: parsed.data.starts_at || null,
          ends_at: parsed.data.ends_at || null,
          cta_label: parsed.data.cta_label || null,
          cta_url: parsed.data.cta_url || null,
        },
        profile.id,
        editing?.id,
      )
      setEditing(null)
      result.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save banner.')
    }
  }
  return (
    <AdminPage
      eyebrow="Homepage"
      title="Banners"
      description="Schedule safe homepage content using existing permitted media references. Binary upload remains deferred to Phase 06."
      actions={
        <button
          onClick={() => open()}
          className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white"
        >
          New banner
        </button>
      }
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
              <p className="mt-4 text-xs text-charcoal/50">
                {item.starts_at ?? 'Now'} → {item.ends_at ?? 'No expiry'}
              </p>
              <button className="mt-5 text-sm underline" onClick={() => open(item)}>
                Edit banner
              </button>
            </article>
          ))}
          {!(result.data ?? []).length && (
            <AdminEmpty>No homepage banners have been created.</AdminEmpty>
          )}
        </div>
      )}
      {editing !== null && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/30 p-5">
          <form onSubmit={submit} className="mx-auto my-8 max-w-2xl space-y-5 bg-ivory p-7">
            <div className="flex justify-between">
              <h2 className="font-display text-4xl text-walnut">
                {editing?.id ? 'Edit banner' : 'New banner'}
              </h2>
              <button type="button" className="underline" onClick={() => setEditing(null)}>
                Close
              </button>
            </div>
            {error && <AdminError message={error} />}
            <label className="field-label">
              Title
              <input
                className="field-input"
                value={values.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </label>
            <label className="field-label">
              Subtitle
              <textarea
                className="field-input"
                rows={3}
                value={values.subtitle}
                onChange={(e) => update('subtitle', e.target.value)}
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="field-label">
                CTA label
                <input
                  className="field-input"
                  value={values.cta_label}
                  onChange={(e) => update('cta_label', e.target.value)}
                />
              </label>
              <label className="field-label">
                CTA destination
                <input
                  className="field-input"
                  placeholder="/shop or https://…"
                  value={values.cta_url}
                  onChange={(e) => update('cta_url', e.target.value)}
                />
              </label>
              <label className="field-label">
                Status
                <select
                  className="field-input"
                  value={values.status}
                  onChange={(e) => update('status', e.target.value)}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>
              <label className="field-label">
                Display order
                <input
                  type="number"
                  className="field-input"
                  value={values.display_order}
                  onChange={(e) => update('display_order', e.target.value)}
                />
              </label>
              <label className="field-label">
                Starts at
                <input
                  type="datetime-local"
                  className="field-input"
                  value={values.starts_at}
                  onChange={(e) => update('starts_at', e.target.value)}
                />
              </label>
              <label className="field-label">
                Ends at
                <input
                  type="datetime-local"
                  className="field-input"
                  value={values.ends_at}
                  onChange={(e) => update('ends_at', e.target.value)}
                />
              </label>
            </div>
            <div className="border border-walnut/10 bg-white p-5">
              <p className="eyebrow">Preview</p>
              <h3 className="mt-3 font-display text-3xl text-walnut">
                {values.title || 'Banner title'}
              </h3>
              <p className="mt-2 text-sm text-charcoal/65">
                {values.subtitle || 'Banner subtitle'}
              </p>
            </div>
            <button className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white">
              Save banner
            </button>
          </form>
        </div>
      )}
    </AdminPage>
  )
}

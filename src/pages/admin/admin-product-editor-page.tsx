/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  getProduct,
  listCategories,
  listMedia,
  saveProduct,
} from '@/features/admin/admin-repository'
import {
  getDemoMediaObjectUrl,
  saveDemoMedia,
  updateDemoMediaAltText,
} from '@/features/admin/demo-admin-repository'
import { env } from '@/config/env'
import { AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
import { useAuth } from '@/features/auth/auth-context'

const schema = z.object({
  name: z.string().trim().min(1).max(160),
  sku: z.string().trim().min(1).max(80),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category_id: z.string().min(1),
  short_description: z.string(),
  description: z.string(),
  regular_price: z.coerce.number().nonnegative().nullable(),
  sale_price: z.coerce.number().nonnegative().nullable(),
  currency: z.string().length(3),
  price_visibility: z.enum(['visible', 'request_quote']),
  material: z.string(),
  colour: z.string(),
  dimensions: z.string(),
  care_instructions: z.string(),
  availability: z.enum(['in_stock', 'out_of_stock', 'made_to_order']),
  customization_available: z.boolean(),
  is_featured: z.boolean(),
  is_new_arrival: z.boolean(),
  display_order: z.coerce.number().int().nonnegative(),
  status: z.enum(['draft', 'published', 'archived']),
})
type FormValues = z.infer<typeof schema>
const defaults: FormValues = {
  name: '',
  sku: '',
  slug: '',
  category_id: '',
  short_description: '',
  description: '',
  regular_price: null,
  sale_price: null,
  currency: 'INR',
  price_visibility: 'visible',
  material: '',
  colour: '',
  dimensions: '',
  care_instructions: '',
  availability: 'made_to_order',
  customization_available: false,
  is_featured: false,
  is_new_arrival: false,
  display_order: 0,
  status: 'draft',
}

function DemoProductImages({
  media,
  primaryMediaId,
  galleryMediaIds,
  previewUrls,
  onUpload,
  onPrimary,
  onGallery,
  onAlt,
}: {
  media: any[]
  primaryMediaId: string
  galleryMediaIds: string[]
  previewUrls: Record<string, string>
  onUpload: (file: File) => Promise<void>
  onPrimary: (id: string) => void
  onGallery: (ids: string[]) => void
  onAlt: (id: string, altText: string) => Promise<void>
}) {
  const addToGallery = (id: string) =>
    onGallery(galleryMediaIds.includes(id) ? galleryMediaIds : [...galleryMediaIds, id])
  const move = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= galleryMediaIds.length) return
    const next = [...galleryMediaIds]
    ;[next[index], next[nextIndex]] = [next[nextIndex], next[index]]
    onGallery(next)
  }
  return (
    <section className="border border-walnut/10 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-walnut">Product photography</h2>
          <p className="mt-2 text-sm text-charcoal/60">
            Upload, preview, select a primary photograph and arrange the gallery before saving.
          </p>
        </div>
        <label className="cursor-pointer bg-walnut px-4 py-3 text-xs uppercase tracking-[.14em] text-white">
          Upload photograph
          <input
            className="sr-only"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={async (event) => {
              const file = event.target.files?.[0]
              if (file) await onUpload(file)
              event.target.value = ''
            }}
          />
        </label>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {media.map((item) => {
          const inGallery = galleryMediaIds.includes(item.id)
          return (
            <article key={item.id} className="border border-walnut/10 p-3">
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                {previewUrls[item.id] ? (
                  <img
                    src={previewUrls[item.id]}
                    alt={item.alt_text}
                    className="aspect-square object-cover"
                  />
                ) : (
                  <div className="aspect-square bg-beige" />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm text-walnut">{item.original_filename}</p>
                  <input
                    className="field-input mt-2 py-2 text-xs"
                    defaultValue={item.alt_text}
                    aria-label={`Alt text for ${item.original_filename}`}
                    onBlur={(event) => void onAlt(item.id, event.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap gap-3 text-xs">
                    <button type="button" className="underline" onClick={() => onPrimary(item.id)}>
                      {primaryMediaId === item.id ? 'Primary selected' : 'Make primary'}
                    </button>
                    <button
                      type="button"
                      className="underline"
                      onClick={() => addToGallery(item.id)}
                    >
                      {inGallery ? 'In gallery' : 'Add to gallery'}
                    </button>
                    {inGallery && (
                      <button
                        type="button"
                        className="underline"
                        onClick={() => onGallery(galleryMediaIds.filter((id) => id !== item.id))}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      {galleryMediaIds.length > 0 && (
        <div className="mt-5 border-t border-walnut/10 pt-4">
          <p className="text-xs uppercase tracking-[.14em] text-walnut">Gallery order</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {galleryMediaIds.map((id, index) => (
              <div
                key={id}
                className="flex items-center gap-2 border border-walnut/15 px-3 py-2 text-xs"
              >
                <span>
                  {index + 1}. {media.find((item) => item.id === id)?.original_filename ?? id}
                </span>
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  aria-label="Move image earlier"
                >
                  ↑
                </button>
                <button type="button" onClick={() => move(index, 1)} aria-label="Move image later">
                  ↓
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {!media.length && (
        <p className="mt-5 text-sm text-charcoal/60">Upload the first local photograph to begin.</p>
      )}
    </section>
  )
}

export function AdminProductEditorPage() {
  const { id } = useParams()
  const editing = Boolean(id)
  const { profile } = useAuth()
  const navigate = useNavigate()
  const product = useAdminResource(() => (id ? getProduct(id) : Promise.resolve(null)), [id])
  const categories = useAdminResource(listCategories)
  const media = useAdminResource(listMedia)
  const [serverError, setServerError] = useState('')
  const [primaryMediaId, setPrimaryMediaId] = useState('')
  const [galleryMediaIds, setGalleryMediaIds] = useState<string[]>([])
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({})
  const initializedProductId = useRef<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<any>({ resolver: zodResolver(schema), defaultValues: defaults })
  useEffect(() => {
    if (product.data && initializedProductId.current !== product.data.id) {
      initializedProductId.current = product.data.id
      reset(product.data as FormValues)
      setPrimaryMediaId(product.data.demo_primary_media_id ?? '')
      setGalleryMediaIds(product.data.demo_gallery_media_ids ?? [])
    }
  }, [product.data, reset])
  useEffect(() => {
    let active = true
    const ids = [primaryMediaId, ...galleryMediaIds].filter(Boolean)
    Promise.all(
      ids.map(async (mediaId) => [mediaId, await getDemoMediaObjectUrl(mediaId)] as const),
    ).then((entries) => {
      if (active)
        setPreviewUrls(
          Object.fromEntries(entries.filter((entry) => entry[1])) as Record<string, string>,
        )
      else entries.forEach(([, url]) => url && URL.revokeObjectURL(url))
    })
    return () => {
      active = false
      setPreviewUrls((current) => {
        Object.values(current).forEach((url) => URL.revokeObjectURL(url))
        return {}
      })
    }
  }, [primaryMediaId, galleryMediaIds])
  useEffect(() => {
    const guard = (event: BeforeUnloadEvent) => {
      if (isDirty) {
        event.preventDefault()
        event.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', guard)
    return () => window.removeEventListener('beforeunload', guard)
  }, [isDirty])
  const name = watch('name')
  const slug = watch('slug')
  useEffect(() => {
    if (!editing && name && !slug)
      setValue(
        'slug',
        name
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      )
  }, [name, slug, editing, setValue])
  const submit = async (values: FormValues) => {
    if (!profile) return
    setServerError('')
    try {
      await saveProduct(
        {
          ...values,
          published_at: values.status === 'published' ? new Date().toISOString() : null,
          ...(env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
            ? {
                demo_primary_media_id: primaryMediaId || null,
                demo_gallery_media_ids: galleryMediaIds,
              }
            : {}),
        },
        profile.id,
        id,
        env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
          ? undefined
          : product.data?.updated_at,
      )
      navigate('/admin/products')
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Could not save product.')
    }
  }
  if (editing && product.loading) return <AdminLoading />
  if (product.error) return <AdminError message={product.error} retry={product.reload} />
  const input = (name: keyof FormValues, label: string, type = 'text') => (
    <label className="field-label">
      {label}
      <input {...register(name)} className="field-input" type={type} />
      {errors[name] && <span className="field-error">{String(errors[name]?.message)}</span>}
    </label>
  )
  return (
    <AdminPage
      eyebrow={editing ? 'Edit product' : 'New product'}
      title={editing ? 'Refine this piece' : 'Add a product'}
      description={
        env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
          ? 'Manage local demo photographs without Docker or Supabase. Changes remain in this browser until saved.'
          : 'Save a draft while details are being prepared. Image upload remains reserved for Phase 06.'
      }
      actions={
        <Link className="text-sm underline" to="/admin/products">
          Back to products
        </Link>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-8" noValidate>
        {serverError && <AdminError message={serverError} />}
        <section className="border border-walnut/10 bg-white p-6">
          <h2 className="font-display text-3xl text-walnut">Basic information</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {input('name', 'Product name')}
            {input('sku', 'SKU')}
            {input('slug', 'Slug')}
            <label className="field-label">
              Category
              <select {...register('category_id')} className="field-input">
                <option value="">Choose a category</option>
                {(categories.data ?? []).map((category: any) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category_id && <span className="field-error">Choose a category.</span>}
            </label>
          </div>
          <label className="field-label mt-5">
            Short description
            <textarea {...register('short_description')} className="field-input" rows={2} />
          </label>
          <label className="field-label mt-5">
            Description
            <textarea {...register('description')} className="field-input" rows={5} />
          </label>
        </section>
        {env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo' && (
          <DemoProductImages
            media={media.data ?? []}
            primaryMediaId={primaryMediaId}
            galleryMediaIds={galleryMediaIds}
            previewUrls={previewUrls}
            onUpload={async (file) => {
              const saved = await saveDemoMedia(file, file.name)
              setGalleryMediaIds((current) => [...current, saved.id])
              if (!primaryMediaId) setPrimaryMediaId(saved.id)
              media.reload()
            }}
            onPrimary={setPrimaryMediaId}
            onGallery={setGalleryMediaIds}
            onAlt={async (mediaId, altText) => {
              await updateDemoMediaAltText(mediaId, altText)
              media.reload()
            }}
          />
        )}
        <section className="border border-walnut/10 bg-white p-6">
          <h2 className="font-display text-3xl text-walnut">Pricing and availability</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {input('regular_price', 'Regular price', 'number')}
            {input('sale_price', 'Sale price', 'number')}
            {input('currency', 'Currency')}
            <label className="field-label">
              Price visibility
              <select {...register('price_visibility')} className="field-input">
                <option value="visible">Visible</option>
                <option value="request_quote">Request a quote</option>
              </select>
            </label>
            <label className="field-label">
              Availability
              <select {...register('availability')} className="field-input">
                <option value="in_stock">In stock</option>
                <option value="out_of_stock">Out of stock</option>
                <option value="made_to_order">Made to order</option>
              </select>
            </label>
            {input('display_order', 'Display order', 'number')}
          </div>
        </section>
        <section className="border border-walnut/10 bg-white p-6">
          <h2 className="font-display text-3xl text-walnut">Specifications and publication</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {input('material', 'Material')}
            {input('colour', 'Colour')}
            {input('dimensions', 'Dimensions')}
            {input('care_instructions', 'Care instructions')}
            <label className="field-label">
              Publication
              <select {...register('status')} className="field-input">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </label>
          </div>
          <div className="mt-5 flex flex-wrap gap-6 text-sm">
            <label>
              <input type="checkbox" {...register('customization_available')} />{' '}
              <span className="ml-2">Customization available</span>
            </label>
            <label>
              <input type="checkbox" {...register('is_featured')} />{' '}
              <span className="ml-2">Featured product</span>
            </label>
            <label>
              <input type="checkbox" {...register('is_new_arrival')} />{' '}
              <span className="ml-2">New arrival</span>
            </label>
          </div>
        </section>
        <div className="flex justify-end gap-3">
          <Link
            to="/admin/products"
            className="border border-walnut/20 px-5 py-3 text-xs uppercase tracking-[.14em]"
          >
            Cancel
          </Link>
          <button
            disabled={isSubmitting}
            className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white disabled:opacity-50"
          >
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </AdminPage>
  )
}

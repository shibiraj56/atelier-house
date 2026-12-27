/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  listCollections,
  listProducts,
  replaceCollectionProducts,
  saveCollection,
} from '@/features/admin/admin-repository'
import { AdminEmpty, AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
import { useAuth } from '@/features/auth/auth-context'
const collectionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string(),
  status: z.enum(['draft', 'published', 'archived']),
  display_order: z.coerce.number().int().nonnegative(),
})
type CollectionValues = z.infer<typeof collectionSchema>
const defaults: CollectionValues = {
  name: '',
  slug: '',
  description: '',
  status: 'draft',
  display_order: 0,
}
export function AdminCollectionsPage() {
  const { profile } = useAuth()
  const result = useAdminResource(listCollections)
  const products = useAdminResource(() => listProducts({ pageSize: 50 }))
  const [editing, setEditing] = useState<any>(null)
  const [members, setMembers] = useState<string[]>([])
  const [productSearch, setProductSearch] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(collectionSchema),
    defaultValues: defaults,
  })
  const open = (item?: any) => {
    setEditing(item ?? {})
    setMembers(
      (item?.collection_products ?? [])
        .sort((a: any, b: any) => a.display_order - b.display_order)
        .map((row: any) => row.product_id),
    )
    reset(
      item
        ? {
            name: item.name,
            slug: item.slug,
            description: item.description,
            status: item.status,
            display_order: item.display_order,
          }
        : defaults,
    )
    setError('')
    setMessage('')
  }
  const close = () => {
    setEditing(null)
    reset(defaults)
  }
  const submit = async (values: any) => {
    if (!profile) return
    try {
      const saved = await saveCollection(values, profile.id, editing?.id)
      if (members.length && saved?.id)
        await replaceCollectionProducts(saved.id, members, saved.updated_at)
      setMessage('Collection saved after database confirmation.')
      close()
      result.reload()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save collection.')
    }
  }
  const visibleProducts = (products.data?.items ?? []).filter((item: any) =>
    `${item.name} ${item.sku}`.toLowerCase().includes(productSearch.toLowerCase()),
  )
  return (
    <AdminPage
      eyebrow="Catalogue"
      title="Collections"
      description="Create curated product groupings and control their public publication state."
      actions={
        <button
          onClick={() => open()}
          className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white"
        >
          New collection
        </button>
      }
    >
      {message && (
        <p className="mb-5 border border-green-900/20 bg-green-50 p-4 text-sm text-green-950">
          {message}
        </p>
      )}
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(result.data ?? []).map((item: any) => (
            <article key={item.id} className="border border-walnut/10 bg-white p-6">
              <p className="text-xs uppercase tracking-[.13em] text-charcoal/45">{item.status}</p>
              <h2 className="mt-3 font-display text-3xl text-walnut">{item.name}</h2>
              <p className="mt-2 text-sm text-charcoal/60">{item.description}</p>
              <p className="mt-5 text-xs text-charcoal/50">
                {item.collection_products?.length ?? 0} selected products
              </p>
              <button className="mt-5 text-sm underline" onClick={() => open(item)}>
                Edit collection
              </button>
            </article>
          ))}
          {!(result.data ?? []).length && <AdminEmpty>No collections found.</AdminEmpty>}
        </div>
      )}
      {editing !== null && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/30 p-5">
          <form
            onSubmit={handleSubmit(submit)}
            className="mx-auto my-8 max-w-3xl space-y-6 bg-ivory p-7"
          >
            <div className="flex justify-between">
              <h2 className="font-display text-4xl text-walnut">
                {editing?.id ? 'Edit collection' : 'New collection'}
              </h2>
              <button type="button" className="underline" onClick={close}>
                Close
              </button>
            </div>
            {error && <AdminError message={error} />}
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field-label">
                Name
                <input className="field-input" {...register('name')} />
                {errors.name && <span className="field-error">{String(errors.name.message)}</span>}
              </label>
              <label className="field-label">
                Slug
                <input className="field-input" {...register('slug')} />
                {errors.slug && <span className="field-error">{String(errors.slug.message)}</span>}
              </label>
              <label className="field-label">
                Status
                <select className="field-input" {...register('status')}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>
              <label className="field-label">
                Display order
                <input type="number" className="field-input" {...register('display_order')} />
              </label>
            </div>
            <label className="field-label">
              Description
              <textarea className="field-input" rows={3} {...register('description')} />
            </label>
            <section className="border border-walnut/10 bg-white p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-2xl text-walnut">Collection products</h3>
                  <p className="mt-1 text-xs text-charcoal/55">
                    Select products from the database. Unpublished products remain hidden from the
                    public collection.
                  </p>
                </div>
                <input
                  className="field-input sm:max-w-xs"
                  placeholder="Search products"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
              </div>
              <div className="mt-4 max-h-64 overflow-y-auto divide-y divide-walnut/10">
                {visibleProducts.map((item: any) => (
                  <label key={item.id} className="flex items-center gap-3 py-3 text-sm">
                    <input
                      type="checkbox"
                      checked={members.includes(item.id)}
                      onChange={(e) =>
                        setMembers((current) =>
                          e.target.checked
                            ? [...current, item.id]
                            : current.filter((id) => id !== item.id),
                        )
                      }
                    />
                    <span className="text-walnut">{item.name}</span>
                    <span className="text-xs text-charcoal/45">{item.sku}</span>
                  </label>
                ))}
                {products.loading && <AdminLoading />}
              </div>
            </section>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                className="border border-walnut/20 px-5 py-3 text-xs uppercase tracking-[.14em]"
                onClick={close}
              >
                Cancel
              </button>
              <button
                disabled={isSubmitting}
                className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white disabled:opacity-50"
              >
                {isSubmitting ? 'Saving…' : 'Save collection'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminPage>
  )
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link, useSearchParams } from 'react-router-dom'
import { useMemo } from 'react'
import { AdminEmpty, AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
import { listProducts, transitionProduct } from '@/features/admin/admin-repository'
import { useAuth } from '@/features/auth/auth-context'
export function AdminProductsPage() {
  const { profile } = useAuth()
  const [params, setParams] = useSearchParams()
  const query = useMemo(
    () => ({
      search: params.get('q') ?? '',
      status: params.get('status') ?? '',
      availability: params.get('availability') ?? '',
      page: Number(params.get('page')) || 1,
    }),
    [params],
  )
  const result = useAdminResource(() => listProducts(query), [JSON.stringify(query)])
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page')
    setParams(next)
  }
  return (
    <AdminPage
      eyebrow="Catalogue"
      title="Products"
      description="Manage the pieces shown across your connected storefront."
      actions={
        <Link
          to="/admin/products/new"
          className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white"
        >
          New product
        </Link>
      }
    >
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_12rem_12rem]">
        <input
          className="field-input"
          value={query.search}
          onChange={(e) => set('q', e.target.value)}
          placeholder="Search name or SKU"
          aria-label="Search products"
        />
        <select
          className="field-input"
          value={query.status}
          onChange={(e) => set('status', e.target.value)}
        >
          <option value="">All publication states</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
        <select
          className="field-input"
          value={query.availability}
          onChange={(e) => set('availability', e.target.value)}
        >
          <option value="">All availability</option>
          <option value="in_stock">In stock</option>
          <option value="out_of_stock">Out of stock</option>
          <option value="made_to_order">Made to order</option>
        </select>
      </div>
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : !result.data?.items.length ? (
        <AdminEmpty>No products match these filters.</AdminEmpty>
      ) : (
        <>
          <div className="overflow-x-auto border border-walnut/10 bg-white">
            <table className="min-w-[850px] w-full text-left text-sm">
              <thead className="border-b border-walnut/10 bg-beige/20 text-xs uppercase tracking-[.12em] text-charcoal/50">
                <tr>
                  <th className="px-4 py-4">Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Pricing</th>
                  <th>Availability</th>
                  <th>Status</th>
                  <th className="px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-walnut/10">
                {result.data.items.map((item: any) => (
                  <tr key={item.id}>
                    <td className="px-4 py-4">
                      <p className="font-medium text-walnut">{item.name}</p>
                      <p className="text-xs text-charcoal/45">{item.slug}</p>
                    </td>
                    <td>{item.sku}</td>
                    <td>{item.categories?.name ?? '—'}</td>
                    <td>
                      {item.price_visibility === 'request_quote'
                        ? 'Request quote'
                        : `₹${Number(item.regular_price ?? 0).toLocaleString('en-IN')}`}
                    </td>
                    <td>{item.availability.replaceAll('_', ' ')}</td>
                    <td>{item.status}</td>
                    <td className="px-4">
                      <div className="flex items-center gap-3">
                        <Link className="underline" to={`/admin/products/${item.id}/edit`}>
                          Edit
                        </Link>
                        {profile && (
                          <button
                            className="text-xs underline"
                            onClick={async () => {
                              await transitionProduct(
                                item.id,
                                item.status === 'published' ? 'draft' : 'published',
                                profile.id,
                                item.updated_at,
                              )
                              result.reload()
                            }}
                          >
                            {item.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm">
            <button
              className="underline disabled:opacity-30"
              disabled={query.page <= 1}
              onClick={() => set('page', String(query.page - 1))}
            >
              Previous
            </button>
            <span>
              Page {query.page} of {result.data.totalPages}
            </span>
            <button
              className="underline disabled:opacity-30"
              disabled={query.page >= result.data.totalPages}
              onClick={() => set('page', String(query.page + 1))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </AdminPage>
  )
}

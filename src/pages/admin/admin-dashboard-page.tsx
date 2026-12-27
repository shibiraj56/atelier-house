/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from 'react-router-dom'
import { ArrowUpRight, Package, ShieldCheck } from 'lucide-react'
import { useAuth } from '@/features/auth/auth-context'
import { dashboardData } from '@/features/admin/admin-repository'
import { AdminEmpty, AdminError, AdminLoading, AdminPage } from '@/features/admin/admin-ui'
import { useAdminResource } from '@/features/admin/use-admin-resource'
export function AdminDashboardPage() {
  const { profile } = useAuth()
  const result = useAdminResource(dashboardData)
  const counts = result.data?.counts
  return (
    <AdminPage
      eyebrow="Overview"
      title={`Good to see you, ${profile?.display_name ?? 'administrator'}.`}
      description="A clear view of your catalogue and the content that shapes your storefront."
      actions={
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white"
        >
          Add product <ArrowUpRight size={15} />
        </Link>
      }
    >
      {result.loading ? (
        <AdminLoading />
      ) : result.error ? (
        <AdminError message={result.error} retry={result.reload} />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Total products', counts?.total],
              ['Published', counts?.published],
              ['Drafts', counts?.draft],
              ['Archived', counts?.archived],
              ['In stock', counts?.inStock],
              ['Out of stock', counts?.outOfStock],
              ['Made to order', counts?.madeToOrder],
              ['Categories', counts?.categories],
              ['Collections', counts?.collections],
              ['Active banners', counts?.banners],
            ].map(([label, value]) => (
              <div key={String(label)} className="border border-walnut/10 bg-white p-5">
                <p className="text-xs uppercase tracking-[.13em] text-charcoal/45">{label}</p>
                <p className="mt-4 font-display text-4xl text-walnut">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="border border-walnut/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <Package className="text-bronze" size={20} />
                <h2 className="font-display text-3xl text-walnut">Recently updated</h2>
              </div>
              {result.data?.recent.length ? (
                <ul className="mt-6 divide-y divide-walnut/10">
                  {result.data.recent.map((item: any) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <div>
                        <p className="text-walnut">{item.name}</p>
                        <p className="text-xs text-charcoal/50">
                          {item.sku} · {item.status}
                        </p>
                      </div>
                      <Link className="text-xs underline" to={`/admin/products/${item.id}/edit`}>
                        Edit
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <AdminEmpty>No products found.</AdminEmpty>
              )}
            </section>
            <section className="border border-walnut/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-bronze" size={20} />
                <h2 className="font-display text-3xl text-walnut">Recent activity</h2>
              </div>
              {result.data?.activity.length ? (
                <ul className="mt-6 divide-y divide-walnut/10">
                  {result.data.activity.map((item: any) => (
                    <li key={item.id} className="py-3 text-sm">
                      <p className="text-walnut">{item.action}</p>
                      <p className="mt-1 text-xs text-charcoal/50">
                        {item.entity_type} · {new Date(item.created_at).toLocaleString()}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <AdminEmpty>No activity has been recorded yet.</AdminEmpty>
              )}
            </section>
          </div>
        </>
      )}
    </AdminPage>
  )
}

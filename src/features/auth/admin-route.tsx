import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './auth-context'
import { catalogueSource, env } from '@/config/env'
export function AdminRoute() {
  const { loading, profileLoading, session, profile, authConfigured } = useAuth()
  const location = useLocation()
  const offlineDemo = env.VITE_APP_MODE === 'demo' && catalogueSource === 'demo'
  if (!authConfigured)
    return (
      <AdminState
        title="Configuration unavailable"
        message="Admin access is disabled until a Supabase project is configured."
      />
    )
  if (loading || (session && profileLoading))
    return <AdminState title="Checking session" message="Verifying administrator access…" />
  if (!session && !offlineDemo)
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  if (!profile || profile.status !== 'active')
    return (
      <AdminState
        title="Access denied"
        message="This account is not an active, provisioned administrator."
      />
    )
  return <Outlet />
}
export function AdminState({ title, message }: { title: string; message: string }) {
  return (
    <main className="min-h-screen bg-ivory px-5 py-20 text-charcoal">
      <div className="mx-auto max-w-xl border border-walnut/15 bg-white p-8">
        <p className="eyebrow">Atelier House admin</p>
        <h1 className="mt-4 font-display text-5xl text-walnut">{title}</h1>
        <p className="mt-4 text-sm leading-6 text-charcoal/65">{message}</p>
      </div>
    </main>
  )
}

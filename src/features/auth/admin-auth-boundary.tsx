import { Outlet } from 'react-router-dom'
import { AuthProvider } from './auth-context'

export function AdminAuthBoundary() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}

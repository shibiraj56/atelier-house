import { AdminState } from '@/features/auth/admin-route'
export function AdminUnavailablePage() {
  return (
    <AdminState
      title="Module unavailable"
      message="This management module is intentionally reserved for a later phase. No fake CRUD operations are exposed."
    />
  )
}

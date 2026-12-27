import { useState } from 'react'
import { useAuth } from '@/features/auth/auth-context'
import { supabase } from '@/lib/supabase/client'
import { AdminError, AdminPage } from '@/features/admin/admin-ui'
export function AdminProfilePage() {
  const { profile, user, refreshProfile } = useAuth()
  const [name, setName] = useState(profile?.display_name ?? '')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!supabase || !profile) return
    setError('')
    setMessage('')
    const { error: updateError } = await supabase
      .from('admin_profiles')
      .update({ display_name: name })
      .eq('id', profile.id)
    if (updateError) {
      setError(updateError.message)
      return
    }
    if (password) {
      const result = await supabase.auth.updateUser({ password })
      if (result.error) {
        setError(result.error.message)
        return
      }
    }
    await refreshProfile()
    setPassword('')
    setMessage('Profile changes were saved.')
  }
  return (
    <AdminPage
      eyebrow="Account"
      title="Your profile"
      description="Update your display name or change your password. Role and administrator status are managed separately."
    >
      <form onSubmit={save} className="max-w-xl space-y-5 border border-walnut/10 bg-white p-6">
        {error && <AdminError message={error} />}
        {message && (
          <p className="border border-green-900/20 bg-green-50 p-4 text-sm text-green-950">
            {message}
          </p>
        )}
        <label className="field-label">
          Display name
          <input
            className="field-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label className="field-label">
          Email
          <input className="field-input bg-beige/20" value={user?.email ?? ''} readOnly />
        </label>
        <label className="field-label">
          New password
          <input
            className="field-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            autoComplete="new-password"
          />
        </label>
        <button className="bg-walnut px-5 py-3 text-xs uppercase tracking-[.14em] text-white">
          Save profile
        </button>
      </form>
    </AdminPage>
  )
}

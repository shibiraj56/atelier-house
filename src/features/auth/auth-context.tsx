/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { catalogueSource, env, isSupabaseConfigured } from '@/config/env'

export interface AdminProfile {
  id: string
  display_name: string
  role: 'owner' | 'editor'
  status: 'active' | 'suspended'
}
interface AuthContextValue {
  session: Session | null
  user: User | null
  profile: AdminProfile | null
  loading: boolean
  profileLoading: boolean
  authConfigured: boolean
  signIn: (email: string, password: string) => Promise<Error | null>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}
const AuthContext = createContext<AuthContextValue | null>(null)
const demoMode = env.VITE_APP_MODE === 'demo' && catalogueSource === 'demo'
const demoProfile: AdminProfile = {
  id: 'demo-owner',
  display_name: 'Offline Demo Owner',
  role: 'owner',
  status: 'active',
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<AdminProfile | null>(() =>
    demoMode && localStorage.getItem('atelier-demo-admin') === 'active' ? demoProfile : null,
  )
  const [loading, setLoading] = useState(!demoMode)
  const [profileLoading, setProfileLoading] = useState(false)
  const [client, setClient] = useState<(typeof import('@/lib/supabase/client'))['supabase']>(null)
  const refreshProfile = useCallback(async () => {
    if (demoMode) {
      setProfile(localStorage.getItem('atelier-demo-admin') === 'active' ? demoProfile : null)
      setProfileLoading(false)
      return
    }
    if (!client || !session?.user) {
      setProfile(null)
      setProfileLoading(false)
      return
    }
    setProfileLoading(true)
    const { data } = await client
      .from('admin_profiles')
      .select('id,display_name,role,status')
      .eq('id', session.user.id)
      .maybeSingle()
    setProfile(data as AdminProfile | null)
    setProfileLoading(false)
  }, [client, session])
  useEffect(() => {
    if (demoMode) return
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }
    let mounted = true
    let unsubscribe = () => {}
    import('@/lib/supabase/client').then(({ supabase: nextClient }) => {
      if (!mounted || !nextClient) {
        setLoading(false)
        return
      }
      setClient(nextClient)
      nextClient.auth.getSession().then(({ data }) => {
        if (mounted) {
          setSession(data.session)
          setLoading(false)
        }
      })
      const { data: listener } = nextClient.auth.onAuthStateChange((_event, nextSession) => {
        if (mounted) {
          setSession(nextSession)
          if (!nextSession) setProfile(null)
        }
      })
      unsubscribe = () => listener.subscription.unsubscribe()
    })
    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])
  useEffect(() => {
    if (!loading) void refreshProfile()
  }, [loading, refreshProfile])
  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      profileLoading,
      authConfigured: isSupabaseConfigured || demoMode,
      signIn: async (email: string, password: string) => {
        if (demoMode) {
          if (email === 'demo@atelier-house.local' && password === 'demo-mode') {
            localStorage.setItem('atelier-demo-admin', 'active')
            setProfile(demoProfile)
            return null
          }
          return new Error('Use the offline demo credentials.')
        }
        const nextClient = client ?? (await import('@/lib/supabase/client')).supabase
        if (!nextClient) return new Error('Supabase is not configured.')
        if (!client) setClient(nextClient)
        for (let attempt = 0; attempt < 2; attempt += 1) {
          const { error } = await nextClient.auth.signInWithPassword({ email, password })
          if (!error || (error.status && error.status < 500) || attempt === 1) return error
          await new Promise((resolve) => window.setTimeout(resolve, 200))
        }
        return new Error('Unable to sign in.')
      },
      signOut: async () => {
        if (demoMode) {
          localStorage.removeItem('atelier-demo-admin')
          setProfile(null)
          return
        }
        if (client) await client.auth.signOut()
      },
      refreshProfile,
    }),
    [session, profile, loading, profileLoading, client, refreshProfile],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}

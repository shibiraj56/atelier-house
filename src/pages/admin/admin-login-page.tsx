import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginForm } from '@/features/auth/login-schema'
import { useAuth } from '@/features/auth/auth-context'
import { env } from '@/config/env'
export function AdminLoginPage() {
  const { authConfigured, loading, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })
  const submit = async ({ email, password }: LoginForm) => {
    setServerError('')
    const error = await signIn(email, password)
    if (error) {
      setServerError('The email or password was not accepted.')
      return
    }
    navigate((location.state as { from?: string } | null)?.from ?? '/admin', { replace: true })
  }
  return (
    <main className="min-h-screen bg-ivory px-5 py-12 text-charcoal">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1fr_.75fr]">
        <div>
          <Link to="/" className="font-display text-3xl text-walnut">
            Atelier House
          </Link>
          <p className="eyebrow mt-16">Secure workspace</p>
          <h1 className="mt-4 max-w-xl font-display text-7xl leading-[.86] text-walnut">
            A quieter way to manage your catalogue.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-charcoal/65">
            {env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
              ? 'Demo-only access. Changes are stored in this browser and never authorize Supabase operations.'
              : 'This administrator area is provisioned for authorized showroom staff only.'}
          </p>
        </div>
        <div className="border border-walnut/15 bg-white p-7 md:p-10">
          <p className="eyebrow">
            {env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
              ? 'Offline demo admin'
              : 'Administrator sign in'}
          </p>
          <h2 className="mt-3 font-display text-4xl text-walnut">Welcome back.</h2>
          {!authConfigured ? (
            <p className="mt-6 text-sm leading-6 text-charcoal/65">
              Supabase is not configured in this environment. Login remains disabled.
            </p>
          ) : (
            <form onSubmit={handleSubmit(submit)} className="mt-8 space-y-5" noValidate>
              {env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo' && (
                <p className="border border-walnut/10 bg-beige/25 p-3 text-xs leading-5 text-charcoal/65">
                  Demo credentials: <code>demo@atelier-house.local</code> / <code>demo-mode</code>
                </p>
              )}
              <label className="field-label">
                Email
                <input
                  {...register('email')}
                  className="field-input"
                  type="email"
                  autoComplete="username"
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </label>
              <label className="field-label">
                Password
                <input
                  {...register('password')}
                  className="field-input"
                  type="password"
                  autoComplete="current-password"
                />
                {errors.password && <span className="field-error">{errors.password.message}</span>}
              </label>
              {serverError && (
                <p className="field-error" role="alert">
                  {serverError}
                </p>
              )}
              <button
                disabled={isSubmitting || loading}
                className="w-full bg-walnut px-5 py-4 text-xs uppercase tracking-[.16em] text-white hover:bg-charcoal disabled:opacity-50"
              >
                {loading ? 'Preparing…' : isSubmitting ? 'Checking…' : 'Sign in'}
              </button>
              <p className="text-xs leading-5 text-charcoal/50">
                Registration is disabled. Password recovery will be connected to the provisioned
                Supabase project.
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}

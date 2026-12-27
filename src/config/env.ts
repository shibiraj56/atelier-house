const raw = import.meta.env as Record<string, string | undefined>
const appMode = raw.VITE_APP_MODE === 'production' ? 'production' : 'demo'
const catalogueSource = raw.VITE_CATALOGUE_SOURCE === 'supabase' ? 'supabase' : 'demo'
export const env = {
  VITE_APP_NAME: raw.VITE_APP_NAME || 'Furniture Demo',
  VITE_APP_MODE: appMode,
  VITE_CATALOGUE_SOURCE: catalogueSource,
  VITE_SITE_URL: raw.VITE_SITE_URL || '',
  VITE_SUPABASE_URL: raw.VITE_SUPABASE_URL || '',
  VITE_SUPABASE_PUBLISHABLE_KEY: raw.VITE_SUPABASE_PUBLISHABLE_KEY || '',
} as const
export const isSupabaseConfigured = Boolean(
  env.VITE_SUPABASE_URL && env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
export { catalogueSource }

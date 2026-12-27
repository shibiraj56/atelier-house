import { catalogueSource, isSupabaseConfigured } from '@/config/env'
import { demoCatalogRepository } from './demo-repository'
import type { CatalogRepository, CatalogSource } from './repository'
export function getCatalogSource(): CatalogSource {
  return catalogueSource
}
export async function getCatalogRepository(): Promise<CatalogRepository> {
  if (catalogueSource === 'supabase') {
    if (!isSupabaseConfigured)
      throw new Error('Catalogue source is Supabase but Supabase credentials are missing.')
    const { createSupabaseCatalogRepository } = await import('./supabase-repository')
    return createSupabaseCatalogRepository()
  }
  return demoCatalogRepository
}

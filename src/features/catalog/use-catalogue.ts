import { useCallback, useEffect, useRef, useState } from 'react'
import { getCatalogRepository } from './source'
import type { CatalogRepository, ProductQuery } from './repository'
const cache = new Map<string, { value: unknown; at: number }>()
function useResource<T>(key: string, load: () => Promise<T>) {
  const [state, setState] = useState<{ data?: T; loading: boolean; error?: Error }>({
    loading: true,
  })
  const loadRef = useRef(load)
  loadRef.current = load
  const run = useCallback(() => {
    let active = true
    setState({ loading: true })
    const cached = cache.get(key)
    if (cached && Date.now() - cached.at < 30_000) {
      setState({ data: cached.value as T, loading: false })
      return () => {
        active = false
      }
    }
    loadRef
      .current()
      .then((data) => {
        if (active) {
          cache.set(key, { value: data, at: Date.now() })
          setState({ data, loading: false })
        }
      })
      .catch(
        (error) =>
          active &&
          setState({
            loading: false,
            error: error instanceof Error ? error : new Error('Catalogue request failed'),
          }),
      )
    return () => {
      active = false
    }
  }, [key])
  useEffect(run, [run])
  return { ...state, retry: run }
}
export function useCatalogue<T>(key: string, load: (repo: CatalogRepository) => Promise<T>) {
  return useResource(
    key,
    useCallback(async () => load(await getCatalogRepository()), [load]),
  )
}
export function useProductListing(query: ProductQuery) {
  const serialized = JSON.stringify(query)
  const key = `products:${serialized}`
  return useCatalogue(
    key,
    useCallback((repo) => repo.listProducts(JSON.parse(serialized) as ProductQuery), [serialized]),
  )
}

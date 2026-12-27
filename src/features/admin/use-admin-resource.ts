import { useEffect, useRef, useState } from 'react'

export function useAdminResource<T>(load: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)
  const loadRef = useRef(load)
  loadRef.current = load
  const dependencyKey = deps.map((value) => String(value)).join('|')

  useEffect(() => {
    let live = true
    setLoading(true)
    setError('')
    loadRef
      .current()
      .then((value) => live && setData(value))
      .catch(
        (reason) =>
          live && setError(reason instanceof Error ? reason.message : 'Could not load this area.'),
      )
      .finally(() => live && setLoading(false))
    return () => {
      live = false
    }
  }, [dependencyKey, version])

  return { data, loading, error, reload: () => setVersion((value) => value + 1) }
}

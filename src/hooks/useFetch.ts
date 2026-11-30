import { useCallback, useEffect, useRef, useState, type DependencyList } from 'react'

export interface FetchResult<T> {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => void
}

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: DependencyList = [],
): FetchResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const fetcherRef = useRef(fetcher)

  useEffect(() => {
    fetcherRef.current = fetcher
  }, [fetcher])

  const refetch = useCallback(() => {
    setRefreshKey((key) => key + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    setLoading(true)
    setError(null)

    fetcherRef
      .current(controller.signal)
      .then((result) => {
        if (active && !controller.signal.aborted) {
          setData(result)
        }
      })
      .catch((err: unknown) => {
        if (active && !controller.signal.aborted) {
          setError(err instanceof Error ? err : new Error('Gagal memuat data'))
        }
      })
      .finally(() => {
        if (active && !controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [...deps, refreshKey])

  return { data, loading, error, refetch }
}

import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDebounce } from './useDebounce'

export interface PeminjamanFilterParamsResult {
  q: string
  paramsFilter: URLSearchParams
  setParam: (key: string, value: string) => void
  setPage: (page: number) => void
  resetFilter: () => void
  sinkronkanPage: (page: number) => void
}

export function usePeminjamanFilterParams(): PeminjamanFilterParamsResult {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const debouncedQ = useDebounce(q, 300)

  const paramsFilter = useMemo(() => {
    const next = new URLSearchParams(searchParams)
    if (debouncedQ) next.set('q', debouncedQ)
    else next.delete('q')
    return next
  }, [searchParams, debouncedQ])

  const setParam = useCallback(
    (key: string, value: string): void => {
      const next = new URLSearchParams(searchParams)
      if (value) next.set(key, value)
      else next.delete(key)
      next.set('page', '1')
      setSearchParams(next)
    },
    [searchParams, setSearchParams],
  )

  const setPage = useCallback(
    (page: number): void => {
      const next = new URLSearchParams(searchParams)
      next.set('page', String(page))
      setSearchParams(next)
    },
    [searchParams, setSearchParams],
  )

  const resetFilter = useCallback((): void => {
    setSearchParams(new URLSearchParams())
  }, [setSearchParams])

  const sinkronkanPage = useCallback(
    (page: number): void => {
      const pageSekarang = Number.parseInt(searchParams.get('page') ?? '1', 10)
      if (pageSekarang === page) return
      const next = new URLSearchParams(searchParams)
      next.set('page', String(page))
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  return { q, paramsFilter, setParam, setPage, resetFilter, sinkronkanPage }
}

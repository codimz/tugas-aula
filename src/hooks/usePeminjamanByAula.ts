import { useMemo } from 'react'
import type { Peminjaman } from '../types/index'
import type { FetchResult } from './useFetch'
import { useGabungPeminjaman } from './useGabungPeminjaman'

export function usePeminjamanByAula(aulaId: number): FetchResult<Peminjaman[]> {
  const hasil = useGabungPeminjaman()

  const items = useMemo(
    () =>
      Number.isFinite(aulaId)
        ? (hasil.data ?? []).filter((item) => item.aulaId === aulaId)
        : [],
    [hasil.data, aulaId],
  )

  return {
    data: items,
    loading: hasil.loading,
    error: hasil.error,
    refetch: hasil.refetch,
  }
}

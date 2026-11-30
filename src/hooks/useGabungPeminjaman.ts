import { useMemo } from 'react'
import { usePengajuan } from '../context/PengajuanContext'
import type { Peminjaman } from '../types/index'
import type { FetchResult } from './useFetch'
import { usePeminjaman } from './usePeminjaman'

export function useGabungPeminjaman(): FetchResult<Peminjaman[]> {
  const { data, loading, error, refetch } = usePeminjaman()
  const { pengajuan } = usePengajuan()

  const gabung = useMemo(() => {
    const byId = new Map<number, Peminjaman>()
    data?.forEach((item) => byId.set(item.id, item))
    pengajuan.forEach((item) => byId.set(item.id, item))
    return [...byId.values()]
  }, [data, pengajuan])

  return { data: gabung, loading, error, refetch }
}

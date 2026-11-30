import { useMemo } from 'react'
import type { Peminjaman } from '../types/index'
import { useAulaList } from './useAulaList'
import { useGabungPeminjaman } from './useGabungPeminjaman'

export interface StatistikHome {
  label: string
  nilai: number
}

export interface RingkasanHomeResult {
  loading: boolean
  error: Error | null
  refetch: () => void
  terbaru: Peminjaman[]
  statistik: StatistikHome[]
}

export function useRingkasanHome(): RingkasanHomeResult {
  const { data, loading, error, refetch } = useGabungPeminjaman()
  const { data: daftarAula, loading: loadingAula, error: errorAula } = useAulaList()

  const terbaru = useMemo(
    () => [...(data ?? [])].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5),
    [data],
  )

  const statistik = useMemo<StatistikHome[]>(
    () => [
      { label: 'Total pengajuan', nilai: data?.length ?? 0 },
      { label: 'Disetujui', nilai: (data ?? []).filter((item) => item.status === 'disetujui').length },
      { label: 'Menunggu', nilai: (data ?? []).filter((item) => item.status === 'menunggu').length },
      { label: 'Jumlah aula', nilai: daftarAula?.length ?? 0 },
    ],
    [data, daftarAula],
  )

  return {
    loading: loading || loadingAula,
    error: error ?? errorAula,
    refetch,
    terbaru,
    statistik,
  }
}

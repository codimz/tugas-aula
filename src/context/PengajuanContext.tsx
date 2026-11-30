import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Peminjaman, StatusPeminjaman } from '../types/index'

interface PengajuanContextValue {
  pengajuan: Peminjaman[]
  tambahPengajuan: (data: Peminjaman) => void
  hapusPengajuan: (id: number) => void
  ubahStatus: (id: number, status: StatusPeminjaman) => void
}

const PengajuanContext = createContext<PengajuanContextValue | null>(null)

export function PengajuanProvider({ children }: { children: ReactNode }) {
  const [pengajuan, setPengajuan] = useLocalStorage<Peminjaman[]>('pengajuan-aula-fst-v1', [])

  const tambahPengajuan = useCallback(
    (data: Peminjaman) => {
      setPengajuan((prev) => [...prev, data])
    },
    [setPengajuan],
  )

  const hapusPengajuan = useCallback(
    (id: number) => {
      setPengajuan((prev) => prev.filter((item) => item.id !== id))
    },
    [setPengajuan],
  )

  const ubahStatus = useCallback(
    (id: number, status: StatusPeminjaman) => {
      setPengajuan((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      )
    },
    [setPengajuan],
  )

  const value = useMemo(
    () => ({ pengajuan, tambahPengajuan, hapusPengajuan, ubahStatus }),
    [pengajuan, tambahPengajuan, hapusPengajuan, ubahStatus],
  )

  return <PengajuanContext.Provider value={value}>{children}</PengajuanContext.Provider>
}

export function usePengajuan(): PengajuanContextValue {
  const context = useContext(PengajuanContext)
  if (!context) {
    throw new Error('usePengajuan harus dipakai di dalam PengajuanProvider')
  }
  return context
}

import { useMemo } from 'react'
import type { Peminjaman } from '../types/index'

export const PER_PAGE = 10

export interface PeminjamanFilterResult {
  items: Peminjaman[]
  total: number
  page: number
  totalPages: number
}

export function usePeminjamanFilter(
  data: Peminjaman[],
  params: URLSearchParams,
): PeminjamanFilterResult {
  const q = params.get('q')?.trim().toLowerCase() ?? ''
  const aula = params.get('aula') ?? ''
  const status = params.get('status') ?? ''
  const kategori = params.get('kategori') ?? ''
  const sort = params.get('sort') ?? 'tanggal'
  const order = params.get('order') ?? 'asc'
  const pageParam = Number.parseInt(params.get('page') ?? '1', 10)
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1

  return useMemo(() => {
    const filtered = data.filter((item) => {
      const haystack =
        `${item.kegiatan} ${item.peminjam.nama} ${item.peminjam.organisasi}`.toLowerCase()
      const cocokQ = !q || haystack.includes(q)
      const cocokAula = !aula || item.aulaId === Number(aula)
      const cocokStatus = !status || item.status === status
      const cocokKategori = !kategori || item.kategori === kategori
      return cocokQ && cocokAula && cocokStatus && cocokKategori
    })

    const arah = order === 'desc' ? -1 : 1
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'kegiatan') return a.kegiatan.localeCompare(b.kegiatan) * arah
      if (sort === 'peserta') return (a.jumlahPeserta - b.jumlahPeserta) * arah
      return a.tanggal.localeCompare(b.tanggal) * arah
    })

    const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * PER_PAGE

    return {
      items: sorted.slice(start, start + PER_PAGE),
      total: sorted.length,
      page: safePage,
      totalPages,
    }
  }, [data, q, aula, status, kategori, sort, order, page])
}

import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import Pagination from '../components/Pagination'
import SearchInput from '../components/SearchInput'
import SelectField, { type SelectOption } from '../components/SelectField'
import { usePengajuan } from '../context/PengajuanContext'
import { daftarAula } from '../data/aula'
import { useDebounce } from '../hooks/useDebounce'
import { usePeminjaman } from '../hooks/usePeminjaman'
import { usePeminjamanFilter } from '../hooks/usePeminjamanFilter'
import type { Peminjaman } from '../types/index'

const opsiAula: SelectOption[] = [
  { value: '', label: 'Semua aula' },
  ...daftarAula.map((aula) => ({ value: String(aula.id), label: aula.nama })),
]

const opsiStatus: SelectOption[] = [
  { value: '', label: 'Semua status' },
  { value: 'menunggu', label: 'Menunggu' },
  { value: 'disetujui', label: 'Disetujui' },
  { value: 'ditolak', label: 'Ditolak' },
]

const opsiKategori: SelectOption[] = [
  { value: '', label: 'Semua kategori' },
  { value: 'seminar', label: 'Seminar' },
  { value: 'rapat', label: 'Rapat' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'lomba', label: 'Lomba' },
]

const opsiSort: SelectOption[] = [
  { value: 'tanggal', label: 'Tanggal' },
  { value: 'kegiatan', label: 'Kegiatan' },
  { value: 'peserta', label: 'Jumlah peserta' },
]

const opsiOrder: SelectOption[] = [
  { value: 'asc', label: 'Menaik' },
  { value: 'desc', label: 'Menurun' },
]

export default function PeminjamanListPage() {
  const { data, loading, error, refetch } = usePeminjaman()
  const { pengajuan } = usePengajuan()
  const [searchParams, setSearchParams] = useSearchParams()

  const semuaPeminjaman = useMemo(() => {
    const byId = new Map<number, Peminjaman>()
    data?.forEach((item) => byId.set(item.id, item))
    pengajuan.forEach((item) => byId.set(item.id, item))
    return [...byId.values()]
  }, [data, pengajuan])

  const q = searchParams.get('q') ?? ''
  const debouncedQ = useDebounce(q, 300)
  const paramsFilter = useMemo(() => {
    const next = new URLSearchParams(searchParams)
    if (debouncedQ) next.set('q', debouncedQ)
    else next.delete('q')
    return next
  }, [searchParams, debouncedQ])

  const { items, total, page } = usePeminjamanFilter(semuaPeminjaman, paramsFilter)

  function setParam(key: string, value: string): void {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    next.set('page', '1')
    setSearchParams(next)
  }

  function setPage(nextPage: number): void {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
  }

  function resetFilter(): void {
    setSearchParams(new URLSearchParams())
  }

  if (loading) return <Loading text="Memuat daftar peminjaman..." />
  if (error) return <ErrorMessage message={error.message} refetch={refetch} />

  return (
    <div className="peminjaman-page">
      <h1>Daftar Peminjaman Aula</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>

      <div className="filter-panel">
        <SearchInput
          value={q}
          placeholder="Cari kegiatan, peminjam, atau organisasi"
          onChange={(value) => setParam('q', value)}
        />
        <SelectField
          label="Aula"
          value={searchParams.get('aula') ?? ''}
          options={opsiAula}
          onChange={(value) => setParam('aula', value)}
        />
        <SelectField
          label="Status"
          value={searchParams.get('status') ?? ''}
          options={opsiStatus}
          onChange={(value) => setParam('status', value)}
        />
        <SelectField
          label="Kategori"
          value={searchParams.get('kategori') ?? ''}
          options={opsiKategori}
          onChange={(value) => setParam('kategori', value)}
        />
        <SelectField
          label="Urutkan"
          value={searchParams.get('sort') ?? 'tanggal'}
          options={opsiSort}
          onChange={(value) => setParam('sort', value)}
        />
        <SelectField
          label="Arah"
          value={searchParams.get('order') ?? 'asc'}
          options={opsiOrder}
          onChange={(value) => setParam('order', value)}
        />
        <Button variant="secondary" onClick={resetFilter}>
          Reset Filter
        </Button>
      </div>

      <p className="result-count">
        Menampilkan {items.length} dari {total} hasil
      </p>

      {items.length === 0 ? (
        <EmptyState
          message="Tidak ada peminjaman yang cocok."
          actionLabel="Reset Filter"
          onAction={resetFilter}
        />
      ) : (
        <div className="list-cards">
          {items.map((item) => (
            <Card
              key={item.id}
              title={item.kegiatan}
              footer={<Link to={`/peminjaman/${item.id}`}>Lihat detail</Link>}
            >
              <p className="task-meta">{item.keperluan}</p>
              <div className="tags">
                <Badge label={item.status} type={item.status} />
                <Badge label={item.kategori} type={item.kategori} />
                <span className="tag">Aula {item.aulaId}</span>
                <span className="tag">{item.tanggal}</span>
                <span className="tag">
                  {item.jamMulai} - {item.jamSelesai}
                </span>
                <span className="tag">{item.jumlahPeserta} peserta</span>
              </div>
              <p className="task-meta">
                {item.peminjam.nama} · {item.peminjam.organisasi}
              </p>
            </Card>
          ))}
        </div>
      )}

      {total > 0 && <Pagination page={page} total={total} onChange={setPage} />}
    </div>
  )
}

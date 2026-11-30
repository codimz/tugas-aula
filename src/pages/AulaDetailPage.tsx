import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import { usePengajuan } from '../context/PengajuanContext'
import { useFetch } from '../hooks/useFetch'
import { usePeminjaman } from '../hooks/usePeminjaman'
import { getAulaById } from '../services/aulaService'
import type { Peminjaman } from '../types/index'

export default function AulaDetailPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const { data: aula, loading, error, refetch } = useFetch(() => getAulaById(id), [id])
  const { data, loading: loadingPeminjaman, error: errorPeminjaman, refetch: refetchPeminjaman } =
    usePeminjaman()
  const { pengajuan } = usePengajuan()

  const semuaPeminjaman = useMemo(() => {
    const byId = new Map<number, Peminjaman>()
    data?.forEach((item) => byId.set(item.id, item))
    pengajuan.forEach((item) => byId.set(item.id, item))
    return [...byId.values()]
  }, [data, pengajuan])

  const untukAula = semuaPeminjaman.filter((item) => item.aulaId === id)

  if (loading || loadingPeminjaman) return <Loading text="Memuat data aula..." />
  if (error) return <ErrorMessage message={error.message} refetch={refetch} />
  if (errorPeminjaman) {
    return <ErrorMessage message={errorPeminjaman.message} refetch={refetchPeminjaman} />
  }
  if (!aula) return <EmptyState message="Aula tidak ditemukan." />

  return (
    <div className="detail-page">
      <h1>{aula.nama}</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>

      <Card title="Informasi aula">
        <p>{aula.deskripsi}</p>
        <p>
          <strong>Kapasitas:</strong> {aula.kapasitas} orang
        </p>
        <p>
          <strong>Lokasi:</strong> {aula.lokasi}
        </p>
        <p>
          <strong>Fasilitas:</strong> {aula.fasilitas.join(', ')}
        </p>
      </Card>

      <h2>Pengajuan untuk aula ini</h2>
      {untukAula.length === 0 ? (
        <EmptyState message="Belum ada pengajuan untuk aula ini." />
      ) : (
        <div className="list-cards">
          {untukAula.map((item) => (
            <Card
              key={item.id}
              title={item.kegiatan}
              footer={<Link to={`/peminjaman/${item.id}`}>Lihat detail</Link>}
            >
              <p>
                <strong>Tanggal:</strong> {item.tanggal}
              </p>
              <p>
                <strong>Peminjam:</strong> {item.peminjam.nama}
              </p>
              <Badge label={item.status} type={item.status} />
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

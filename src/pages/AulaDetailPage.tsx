import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import { useFetch } from '../hooks/useFetch'
import { usePeminjamanByAula } from '../hooks/usePeminjamanByAula'
import { getAulaById } from '../services/aulaService'

export default function AulaDetailPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const valid = Number.isFinite(id) && id > 0

  const {
    data: aula,
    loading: loadingAula,
    error,
    refetch,
  } = useFetch(
    () => {
      if (!valid) return Promise.reject(new Error('ID aula tidak valid'))
      return getAulaById(id)
    },
    [id, valid],
  )

  const {
    data: untukAula,
    loading: loadingPeminjaman,
    error: errorPeminjaman,
    refetch: refetchPeminjaman,
  } = usePeminjamanByAula(id)

  if (loadingAula || loadingPeminjaman) return <Loading text="Memuat data aula..." />
  if (error) {
    return <ErrorMessage message={error.message} refetch={valid ? refetch : undefined} />
  }
  if (errorPeminjaman) {
    return <ErrorMessage message={errorPeminjaman.message} refetch={refetchPeminjaman} />
  }
  if (!aula) return <EmptyState message="Aula tidak ditemukan." />

  const daftarUntukAula = untukAula ?? []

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
      {daftarUntukAula.length === 0 ? (
        <EmptyState message="Belum ada pengajuan untuk aula ini." />
      ) : (
        <div className="list-cards">
          {daftarUntukAula.map((item) => (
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

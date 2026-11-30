import { Link, useNavigate, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import SelectField, { type SelectOption } from '../components/SelectField'
import { usePengajuan } from '../context/PengajuanContext'
import { useFetch } from '../hooks/useFetch'
import { getPeminjamanById } from '../services/peminjamanService'
import { BATAS_ID_LOKAL, type StatusPeminjaman } from '../types/index'

const opsiStatus: SelectOption[] = [
  { value: 'menunggu', label: 'Menunggu' },
  { value: 'disetujui', label: 'Disetujui' },
  { value: 'ditolak', label: 'Ditolak' },
]

export default function PeminjamanDetailPage() {
  const { id: idParam } = useParams()
  const navigate = useNavigate()
  const id = Number(idParam)
  const valid = Number.isFinite(id) && id > 0
  const lokal = id > BATAS_ID_LOKAL
  const { pengajuan, hapusPengajuan, ubahStatus } = usePengajuan()

  const { data, loading, error, refetch } = useFetch(
    (signal) => {
      if (!valid) return Promise.reject(new Error('ID peminjaman tidak valid'))
      if (lokal) return Promise.resolve(null)
      return getPeminjamanById(id, signal)
    },
    [id, valid, lokal],
  )

  const localItem = lokal ? pengajuan.find((item) => item.id === id) ?? null : null
  const item = lokal ? localItem : data

  function handleHapus(): void {
    if (!item) return
    if (!window.confirm('Hapus pengajuan ini?')) return
    hapusPengajuan(item.id)
    navigate(-1)
  }

  if (loading) return <Loading text="Memuat detail peminjaman..." />
  if (error) {
    return <ErrorMessage message={error.message} refetch={valid ? refetch : undefined} />
  }
  if (!item) {
    return (
      <EmptyState
        message="Data tidak ditemukan."
        actionLabel="Kembali"
        onAction={() => navigate(-1)}
      />
    )
  }

  return (
    <div className="detail-page">
      <Button variant="secondary" onClick={() => navigate(-1)}>
        Kembali
      </Button>
      <h1>{item.kegiatan}</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>

      <div className="detail-grid">
        <Card title="Informasi peminjaman">
          <p>
            <strong>ID:</strong> {item.id}
          </p>
          <p>
            <strong>Kegiatan:</strong> {item.kegiatan}
          </p>
          <p>
            <strong>Keperluan:</strong> {item.keperluan}
          </p>
          <p>
            <strong>Tanggal:</strong> {item.tanggal}
          </p>
          <p>
            <strong>Jam:</strong> {item.jamMulai} - {item.jamSelesai}
          </p>
          <p>
            <strong>Jumlah peserta:</strong> {item.jumlahPeserta}
          </p>
          <p>
            <strong>Status:</strong> <Badge label={item.status} type={item.status} />
          </p>
          <p>
            <strong>Kategori:</strong> <Badge label={item.kategori} type={item.kategori} />
          </p>
        </Card>

        <Card title="Peminjam">
          <p>
            <strong>Nama:</strong> {item.peminjam.nama}
          </p>
          <p>
            <strong>Email:</strong> {item.peminjam.email}
          </p>
          <p>
            <strong>Telepon:</strong> {item.peminjam.telepon}
          </p>
          <p>
            <strong>Organisasi:</strong> {item.peminjam.organisasi}
          </p>
        </Card>

        <Card title="Aula">
          <p>
            <Link to={`/aula/${item.aulaId}`}>Lihat informasi Aula {item.aulaId}</Link>
          </p>
        </Card>
      </div>

      {lokal && (
        <Card title="Kelola pengajuan">
          <div className="detail-actions">
            <SelectField
              label="Ubah status"
              value={item.status}
              options={opsiStatus}
              onChange={(value) => ubahStatus(item.id, value as StatusPeminjaman)}
            />
            <Button variant="danger" onClick={handleHapus}>
              Hapus Pengajuan
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}

import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import { usePengajuan } from '../context/PengajuanContext'
import { daftarAula } from '../data/aula'
import { usePeminjaman } from '../hooks/usePeminjaman'
import type { Peminjaman } from '../types/index'

export default function HomePage() {
  const { data, loading, error, refetch } = usePeminjaman()
  const { pengajuan } = usePengajuan()

  const semuaPeminjaman = useMemo(() => {
    const byId = new Map<number, Peminjaman>()
    data?.forEach((item) => byId.set(item.id, item))
    pengajuan.forEach((item) => byId.set(item.id, item))
    return [...byId.values()]
  }, [data, pengajuan])

  const terbaru = useMemo(
    () => [...semuaPeminjaman].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5),
    [semuaPeminjaman],
  )

  if (loading) return <Loading text="Memuat ringkasan aplikasi..." />
  if (error) return <ErrorMessage message={error.message} refetch={refetch} />

  const statistik = [
    { label: 'Total pengajuan', nilai: semuaPeminjaman.length },
    { label: 'Disetujui', nilai: semuaPeminjaman.filter((item) => item.status === 'disetujui').length },
    { label: 'Menunggu', nilai: semuaPeminjaman.filter((item) => item.status === 'menunggu').length },
    { label: 'Jumlah aula', nilai: daftarAula.length },
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <p className="prompt">Teknik Informatika · UIN Sunan Gunung Djati Bandung</p>
        <h1>Peminjaman Aula FST</h1>
        <p>Muhammad Ali Khadim · 1247050095</p>
        <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>
        <div className="actions">
          <Link className="btn primary" to="/peminjaman">
            Lihat Peminjaman
          </Link>
          <Link className="btn secondary" to="/ajukan">
            Ajukan Peminjaman
          </Link>
        </div>
      </section>

      <div className="stats-grid">
        {statistik.map((item) => (
          <Card key={item.label} title={item.label}>
            <p className="stat-value">{item.nilai}</p>
          </Card>
        ))}
      </div>

      <section className="home-section">
        <h2>5 pengajuan terbaru</h2>
        {terbaru.length === 0 ? (
          <EmptyState message="Belum ada pengajuan." />
        ) : (
          <div className="list-cards">
            {terbaru.map((item) => (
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
      </section>
    </div>
  )
}

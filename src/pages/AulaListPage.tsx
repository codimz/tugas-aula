import { Link } from 'react-router-dom'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loading from '../components/Loading'
import { useFetch } from '../hooks/useFetch'
import { getAulaList } from '../services/aulaService'
import type { Aula } from '../types/index'

export default function AulaListPage() {
  const { data, loading, error, refetch } = useFetch<Aula[]>(() => getAulaList(), [])

  if (loading) return <Loading text="Memuat katalog aula..." />
  if (error) return <ErrorMessage message={error.message} refetch={refetch} />
  if (!data?.length) return <EmptyState message="Katalog aula belum tersedia." />

  return (
    <div className="aula-page">
      <h1>Katalog Aula</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>
      <div className="list-cards">
        {data.map((aula) => (
          <Card
            key={aula.id}
            title={aula.nama}
            footer={<Link to={`/aula/${aula.id}`}>Lihat detail aula</Link>}
          >
            <p className="task-meta">{aula.deskripsi}</p>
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
        ))}
      </div>
    </div>
  )
}

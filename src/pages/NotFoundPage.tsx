import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <EmptyState message="Halaman yang Anda cari tidak ditemukan." />
      <p>
        <Link className="btn primary" to="/">
          Kembali ke beranda
        </Link>
      </p>
    </div>
  )
}

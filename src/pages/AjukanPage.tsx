import { Link } from 'react-router-dom'
import Card from '../components/Card'

export default function AjukanPage() {
  return (
    <div className="ajukan-page">
      <h1>Ajukan Peminjaman</h1>
      <Card title="Formulir pengajuan">
        <p>Formulir pengajuan akan diisi pada tahap berikutnya.</p>
        <p>
          <Link to="/peminjaman">Lihat daftar peminjaman</Link>
        </p>
      </Card>
    </div>
  )
}

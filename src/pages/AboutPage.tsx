import { Link } from 'react-router-dom'
import Card from '../components/Card'

const teknologi = [
  'React 19 + TypeScript',
  'Vite',
  'React Router',
  'Context API',
  'JSONPlaceholder',
  'CSS native',
]

const fitur = [
  { key: 'routing', nama: 'Client-side routing', deskripsi: 'Navigasi antarhalaman tanpa reload penuh.' },
  { key: 'state', nama: 'Berbagai jenis state', deskripsi: 'Local, global, server, URL, dan controlled form.' },
  { key: 'filter', nama: 'Pencarian dan filter', deskripsi: 'Kontrol tersimpan di URL sehingga dapat dibagikan.' },
  { key: 'tema', nama: 'Tema terang/gelap', deskripsi: 'Pilihan tema disimpan di localStorage.' },
]

export default function AboutPage() {
  return (
    <div className="about-page">
      <h1>Tentang Aplikasi</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>

      <Card title="Tujuan aplikasi">
        <p>
          Aplikasi ini membantu mahasiswa melihat katalog aula, mencari pengajuan peminjaman,
          menyaring data, serta mempelajari penerapan React Router, State Management, dan Data
          Fetching.
        </p>
      </Card>

      <Card title="Teknologi">
        <ul>
          {teknologi.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card title="Fitur utama">
        <ul>
          {fitur.map((item) => (
            <li key={item.key}>
              <strong>{item.nama}:</strong> {item.deskripsi}
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Pembuat">
        <p>Muhammad Ali Khadim</p>
        <p>NIM 1247050095</p>
        <p>
          <Link to="/peminjaman">Lihat daftar peminjaman</Link>
        </p>
      </Card>
    </div>
  )
}

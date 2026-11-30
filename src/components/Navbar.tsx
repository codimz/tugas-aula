import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { tema, toggleTema } = useTheme()

  return (
    <nav className="nav" aria-label="Navigasi utama">
      <a href="#tentang">Tentang</a>
      <a href="#form-kegiatan">Form Kegiatan</a>
      <a href="#agenda">Agenda</a>
      <button type="button" className="btn small theme-toggle" onClick={toggleTema}>
        {tema === 'terang' ? 'Mode Gelap' : 'Mode Terang'}
      </button>
    </nav>
  )
}

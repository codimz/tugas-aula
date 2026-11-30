import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/peminjaman', label: 'Peminjaman', end: false },
  { to: '/aula', label: 'Aula', end: false },
  { to: '/ajukan', label: 'Ajukan', end: false },
  { to: '/tentang', label: 'Tentang', end: false },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { tema, toggleTema } = useTheme()

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          Peminjaman Aula FST
        </NavLink>
        <button
          type="button"
          className="btn small hamburger"
          aria-expanded={open}
          aria-controls="nav-utama"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          Menu
        </button>
        <nav
          id="nav-utama"
          className={`nav-links${open ? ' open' : ''}`}
          aria-label="Navigasi utama"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="btn small theme-toggle"
            aria-pressed={tema === 'gelap'}
            onClick={toggleTema}
          >
            {tema === 'terang' ? 'Mode Gelap' : 'Mode Terang'}
          </button>
        </nav>
      </div>
    </header>
  )
}

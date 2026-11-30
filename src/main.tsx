import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { PengajuanProvider } from './context/PengajuanContext'
import { ThemeProvider } from './context/ThemeContext'
import { router } from './router'
import './index.css'

// Titik masuk aplikasi: pasang komponen App ke elemen #app.
const rootElement = document.getElementById('app')
if (!rootElement) throw new Error('Elemen #app tidak ditemukan')

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider>
      <PengajuanProvider>
        <RouterProvider router={router} />
      </PengajuanProvider>
    </ThemeProvider>
  </StrictMode>,
)

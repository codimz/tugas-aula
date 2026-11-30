import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/App'
import './style.css'

// Titik masuk aplikasi: pasang komponen App ke elemen #app.
const rootElement = document.getElementById('app')
if (!rootElement) throw new Error('Elemen #app tidak ditemukan')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import { useState } from 'react'

// Props: identitas dan nama aplikasi ditentukan oleh App.
interface InfoPanelProps {
  appName: string
  author: string
  nim: string
  identity: string
}

export default function InfoPanel({ appName, author, nim, identity }: InfoPanelProps) {
  // State lokal: mengatur info aplikasi tampil atau tersembunyi.
  const [open, setOpen] = useState(false)

  // Event handler tombol: membalik nilai state.
  function handleToggle() {
    setOpen((prev) => !prev)
  }

  return (
    <section className="panel info" aria-labelledby="info-title">
      <h2 id="info-title">Tentang aplikasi</h2>
      <button type="button" className="btn" onClick={handleToggle} aria-expanded={open}>
        {open ? 'Sembunyikan info' : 'Tampilkan info'}
      </button>
      {open && (
        <div className="info-body">
          <p>{appName} dibuat sebagai contoh aplikasi React untuk tugas Pengembangan Aplikasi Web.</p>
          <p>{author} · NIM {nim} · {identity}</p>
          <p>Seluruh data kegiatan adalah data contoh buatan, bukan data resmi HIMATIF.</p>
        </div>
      )}
    </section>
  )
}

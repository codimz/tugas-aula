import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Category, EventInput, EventItem } from '../types'

// Props dari App: data yang diedit serta callback submit/batal.
interface EventFormProps {
  editingEvent: EventItem | null
  onSubmit: (input: EventInput) => void
  onCancel: () => void
}

function toInput(event: EventItem | null): EventInput {
  return {
    title: event?.title ?? '',
    category: event?.category ?? 'seni',
    date: event?.date ?? '',
    time: event?.time ?? '',
    location: event?.location ?? '',
    description: event?.description ?? '',
    quota: event?.quota ?? 20,
  }
}

export default function EventForm({ editingEvent, onSubmit, onCancel }: EventFormProps) {
  // State formulir: satu objek berisi semua field terkontrol.
  const [form, setForm] = useState<EventInput>(() => toInput(editingEvent))

  // Saat data edit berubah, isi formulir ikut tersinkron.
  useEffect(() => {
    setForm(toInput(editingEvent))
  }, [editingEvent])

  // Event handler untuk input/select/textarea.
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((prev) => {
      switch (name) {
        case 'title': return { ...prev, title: value }
        case 'category': return { ...prev, category: value as Category }
        case 'date': return { ...prev, date: value }
        case 'time': return { ...prev, time: value }
        case 'location': return { ...prev, location: value }
        case 'description': return { ...prev, description: value }
        case 'quota': return { ...prev, quota: Number(value) }
        default: return prev
      }
    })
  }

  // Event handler submit: validasi ringan lalu kirim data ke App.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!form.title.trim() || !form.location.trim()) return
    onSubmit({
      ...form,
      title: form.title.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
    })
    if (!editingEvent) setForm(toInput(null))
  }

  return (
    <section id="form-kegiatan" className="panel" aria-labelledby="form-title">
      <h2 id="form-title">{editingEvent ? 'Edit kegiatan' : 'Tambah kegiatan'}</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <label>
          Nama kegiatan
          <input name="title" value={form.title} onChange={handleChange} required maxLength={100} />
        </label>
        <div className="row">
          <label>
            Bidang
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="seni">Seni</option>
              <option value="olahraga">Olahraga</option>
            </select>
          </label>
          <label>
            Kuota peserta
            <input name="quota" type="number" min={1} value={form.quota} onChange={handleChange} required />
          </label>
        </div>
        <div className="row">
          <label>
            Tanggal
            <input name="date" type="date" value={form.date} onChange={handleChange} required />
          </label>
          <label>
            Jam
            <input name="time" type="time" value={form.time} onChange={handleChange} required />
          </label>
        </div>
        <label>
          Tempat
          <input name="location" value={form.location} onChange={handleChange} required maxLength={80} />
        </label>
        <label>
          Deskripsi
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} maxLength={200} />
        </label>
        <div className="actions">
          <button type="submit" className="btn primary">
            {editingEvent ? 'Simpan perubahan' : 'Tambah kegiatan'}
          </button>
          {editingEvent && (
            <button type="button" className="btn" onClick={onCancel}>
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

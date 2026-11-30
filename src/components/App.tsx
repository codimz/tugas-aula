import { useEffect, useState } from 'react'
import EventForm from './EventForm'
import { seedEvents } from '../data/seed'
import { loadFromStorage, saveToStorage } from '../storage'
import type { EventInput, EventItem } from '../types'

const STORAGE_KEY = 'agenda-himti-v1'

export default function App() {
  // State daftar kegiatan: dimuat sekali dari localStorage saat mount.
  const [events, setEvents] = useState<EventItem[]>(() =>
    loadFromStorage<EventItem[]>(STORAGE_KEY, seedEvents),
  )

  // State id yang sedang diedit; null berarti mode tambah.
  const [editingId, setEditingId] = useState<number | null>(null)

  // Efek: simpan daftar setiap kali state berubah.
  useEffect(() => {
    saveToStorage<EventItem[]>(STORAGE_KEY, events)
  }, [events])

  const editingEvent = events.find((event) => event.id === editingId) ?? null

  // Event handler dari EventForm: tambah baru atau perbarui data yang diedit.
  function handleSubmit(input: EventInput): void {
    if (editingId !== null) {
      setEvents((prev) =>
        prev.map((event) => (event.id === editingId ? { ...event, ...input } : event)),
      )
      setEditingId(null)
      return
    }

    const nextId = events.length ? Math.max(...events.map((event) => event.id)) + 1 : 1
    setEvents((prev) => [
      ...prev,
      {
        id: nextId,
        ...input,
        participants: 0,
        registered: false,
        status: 'rencana',
      },
    ])
  }

  function handleCancel(): void {
    setEditingId(null)
  }

  return (
    <div>
      <header className="top">
        <p className="prompt">mahasiswa@tugas:~$</p>
        <h1>Dashboard Tugas Kuliah</h1>
        <p className="stats">
          Muhammad Ali Khadim · NIM 1247050095 · Teknik Informatika, UIN Sunan Gunung Djati Bandung
        </p>
      </header>

      <main className="layout">
        <EventForm
          editingEvent={editingEvent}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        <section className="panel">
          <h2>Ringkasan</h2>
          <p>{events.length} kegiatan tersimpan.</p>
          {editingEvent && <p>Sedang mengedit: {editingEvent.title}</p>}
        </section>
      </main>
    </div>
  )
}

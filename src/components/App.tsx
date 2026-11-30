import { useEffect, useState } from 'react'
import EventForm from './EventForm'
import EventFilters from './EventFilters'
import EventList from './EventList'
import { seedEvents } from '../data/seed'
import { loadFromStorage, saveToStorage } from '../storage'
import type { EventInput, EventItem, FilterValue } from '../types'

const STORAGE_KEY = 'agenda-himti-v1'

export default function App() {
  // State daftar kegiatan: dimuat sekali dari localStorage saat mount.
  const [events, setEvents] = useState<EventItem[]>(() =>
    loadFromStorage<EventItem[]>(STORAGE_KEY, seedEvents),
  )

  // State id yang sedang diedit; null berarti mode tambah.
  const [editingId, setEditingId] = useState<number | null>(null)

  // State pencarian dan filter untuk menyaring daftar kegiatan.
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterValue>('semua')

  // Efek: simpan daftar setiap kali state berubah.
  useEffect(() => {
    saveToStorage<EventItem[]>(STORAGE_KEY, events)
  }, [events])

  const editingEvent = events.find((event) => event.id === editingId) ?? null

  // Derived state: hasil cari + filter dihitung ulang saat state berubah.
  const visibleEvents = events.filter((event) => {
    const keyword = search.trim().toLowerCase()
    const matchesSearch =
      !keyword ||
      `${event.title} ${event.location} ${event.description}`.toLowerCase().includes(keyword)
    const matchesFilter =
      filter === 'semua' || event.category === filter || event.status === filter
    return matchesSearch && matchesFilter
  })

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
        <div className="sidebar">
          <EventForm
            editingEvent={editingEvent}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
          <EventFilters
            search={search}
            filter={filter}
            onSearchChange={setSearch}
            onFilterChange={setFilter}
          />
        </div>

        <section className="panel" aria-labelledby="list-title">
          <div className="list-head">
            <h2 id="list-title">Daftar kegiatan</h2>
            <p className="stats">{visibleEvents.length} dari {events.length} ditampilkan</p>
          </div>
          {/* Event handler edit: kirim id ke state agar form berpindah ke mode edit. */}
          <EventList events={visibleEvents} onEdit={(id) => setEditingId(id)} />
        </section>
      </main>
    </div>
  )
}

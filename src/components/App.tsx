import { useEffect, useState } from 'react'
import Header from './Header'
import EventForm from './EventForm'
import EventFilters from './EventFilters'
import EventList from './EventList'
import InfoPanel from './InfoPanel'
import About from './About'
import { seedEvents } from '../data/seed'
import { loadFromStorage, saveToStorage } from '../storage'
import type { EventInput, EventItem, EventStatus, FilterValue } from '../types'

const STORAGE_KEY = 'agenda-himatif-v1'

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

  const totalParticipants = events.reduce((sum, event) => sum + event.participants, 0)
  const followedEvents = events.filter((event) => event.registered).length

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

  // Event handler status: mengubah status satu kegiatan.
  function handleStatusChange(id: number, status: EventStatus): void {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, status } : event)))
  }

  // Event handler hapus: konfirmasi dulu, lalu buang dari state.
  function handleDelete(id: number): void {
    if (!window.confirm('Hapus kegiatan ini?')) return
    setEvents((prev) => prev.filter((event) => event.id !== id))
    if (editingId === id) setEditingId(null)
  }

  // Event handler pendaftaran: daftar/batal dengan pengecekan kuota dan status.
  function handleToggleRegister(id: number): void {
    setEvents((prev) =>
      prev.map((event) => {
        if (event.id !== id) return event
        if (event.registered) {
          return {
            ...event,
            registered: false,
            participants: Math.max(0, event.participants - 1),
          }
        }
        if (event.status === 'selesai' || event.participants >= event.quota) return event
        return { ...event, registered: true, participants: event.participants + 1 }
      }),
    )
  }

  return (
    <div>
      <Header
        appName="Agenda Seni & Olahraga HIMATIF"
        author="Muhammad Ali Khadim"
        nim="1247050095"
        identity="Teknik Informatika, UIN Sunan Gunung Djati Bandung"
        total={events.length}
        participants={totalParticipants}
        registered={followedEvents}
      />

      <nav className="nav" aria-label="Navigasi utama">
        <a href="#tentang">Tentang</a>
        <a href="#form-kegiatan">Form Kegiatan</a>
        <a href="#agenda">Agenda</a>
      </nav>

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
          <InfoPanel
            appName="Agenda Seni & Olahraga HIMATIF"
            author="Muhammad Ali Khadim"
            nim="1247050095"
            identity="Teknik Informatika, UIN Sunan Gunung Djati Bandung"
          />
        </div>

        <section id="agenda" className="panel" aria-labelledby="list-title">
          <div className="list-head">
            <h2 id="list-title">Daftar kegiatan</h2>
            <p className="stats">{visibleEvents.length} dari {events.length} ditampilkan</p>
          </div>
          <EventList
            events={visibleEvents}
            onEdit={(id) => setEditingId(id)}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            onToggleRegister={handleToggleRegister}
          />
        </section>
      </main>

      <About
        nama="Muhammad Ali Khadim"
        nim="1247050095"
        prodi="Teknik Informatika"
        universitas="UIN Sunan Gunung Djati Bandung"
      />
    </div>
  )
}

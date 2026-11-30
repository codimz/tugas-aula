import type { EventItem, EventStatus } from '../types'
import EventCard from './EventCard'
import EmptyState from './EmptyState'

// Props: daftar hasil filter dan callback dari App diteruskan ke tiap kartu.
interface EventListProps {
  events: EventItem[]
  onEdit: (id: number) => void
  onDelete: (id: number) => void
  onStatusChange: (id: number, status: EventStatus) => void
  onToggleRegister: (id: number) => void
}

export default function EventList({
  events,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleRegister,
}: EventListProps) {
  // Conditional rendering: daftar kosong diganti pesan kosong.
  if (events.length === 0) {
    return <EmptyState />
  }

  // List rendering: key memakai id unik tiap kegiatan.
  return (
    <ul className="tasks">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onToggleRegister={onToggleRegister}
        />
      ))}
    </ul>
  )
}

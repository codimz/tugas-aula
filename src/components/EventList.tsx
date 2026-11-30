import type { EventItem } from '../types'
import EventCard from './EventCard'
import EmptyState from './EmptyState'

// Props: daftar hasil filter dan callback edit diteruskan ke tiap kartu.
interface EventListProps {
  events: EventItem[]
  onEdit: (id: number) => void
}

export default function EventList({ events, onEdit }: EventListProps) {
  // Conditional rendering: daftar kosong diganti pesan kosong.
  if (events.length === 0) {
    return <EmptyState />
  }

  // List rendering: key memakai id unik tiap kegiatan.
  return (
    <ul className="tasks">
      {events.map((event) => (
        <EventCard key={event.id} event={event} onEdit={onEdit} />
      ))}
    </ul>
  )
}

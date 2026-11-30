import type { EventItem } from '../types'
import CategoryBadge from './CategoryBadge'
import { statusLabel } from '../data/labels'

// Props: satu kegiatan dan callback edit yang berasal dari App.
interface EventCardProps {
  event: EventItem
  onEdit: (id: number) => void
}

function formatDate(iso: string): string {
  if (!iso) return 'Tanpa tanggal'
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function EventCard({ event, onEdit }: EventCardProps) {
  return (
    <li className="task">
      <div className="task-body">
        <p className="task-title">{event.title}</p>
        <p className="task-meta">
          {formatDate(event.date)} · {event.time} · {event.location}
        </p>
        <p className="task-meta">{event.description}</p>
        <p className="tags">
          <CategoryBadge category={event.category} />
          <span className={`tag status-${event.status}`}>{statusLabel[event.status]}</span>
          <span className="tag">{event.participants}/{event.quota} peserta</span>
        </p>
      </div>
      <div className="task-actions">
        <button type="button" className="btn small" onClick={() => onEdit(event.id)}>
          Edit
        </button>
      </div>
    </li>
  )
}

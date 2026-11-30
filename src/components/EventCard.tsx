import type { EventItem, EventStatus } from '../types'
import CategoryBadge from './CategoryBadge'
import { statusLabel } from '../data/labels'

// Props: satu kegiatan dan callback edit/hapus/status/pendaftaran dari App.
interface EventCardProps {
  event: EventItem
  onEdit: (id: number) => void
  onDelete: (id: number) => void
  onStatusChange: (id: number, status: EventStatus) => void
  onToggleRegister: (id: number) => void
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

export default function EventCard({
  event,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleRegister,
}: EventCardProps) {
  const isFull = event.participants >= event.quota
  const cannotRegister = event.status === 'selesai' || (!event.registered && isFull)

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
        {/* Event handler status: pilihan status diteruskan ke App. */}
        <select
          value={event.status}
          onChange={(e) => onStatusChange(event.id, e.target.value as EventStatus)}
          aria-label="Ubah status kegiatan"
        >
          {(['rencana', 'dibuka', 'selesai'] as EventStatus[]).map((status) => (
            <option key={status} value={status}>
              {statusLabel[status]}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={`btn small ${event.registered ? 'primary' : ''}`}
          onClick={() => onToggleRegister(event.id)}
          disabled={cannotRegister}
          title={cannotRegister ? 'Kuota penuh atau kegiatan selesai' : undefined}
        >
          {event.registered ? 'Batal ikut' : 'Daftar'}
        </button>
        <button type="button" className="btn small" onClick={() => onEdit(event.id)}>
          Edit
        </button>
        <button type="button" className="btn small danger" onClick={() => onDelete(event.id)}>
          Hapus
        </button>
      </div>
    </li>
  )
}

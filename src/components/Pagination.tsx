import { PER_PAGE } from '../hooks/usePeminjamanFilter'
import Button from './Button'

interface PaginationProps {
  page: number
  total: number
  perPage?: number
  onChange: (page: number) => void
}

export default function Pagination({ page, total, perPage = PER_PAGE, onChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / perPage))

  return (
    <nav className="pagination" aria-label="Paginasi">
      <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Sebelumnya
      </Button>
      <span>
        Halaman {page} dari {totalPages}
      </span>
      <Button
        variant="secondary"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Berikutnya
      </Button>
    </nav>
  )
}

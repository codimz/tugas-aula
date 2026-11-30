import Button from './Button'

interface EmptyStateProps {
  message?: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({
  message = 'Belum ada data yang cocok.',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      <p className="empty">{message}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

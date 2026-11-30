// Props opsional: pesan bisa diganti sesuai kondisi daftar.
interface EmptyStateProps {
  message?: string
}

export default function EmptyState({ message = 'Belum ada kegiatan yang cocok.' }: EmptyStateProps) {
  return <p className="empty">{message}</p>
}

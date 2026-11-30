interface LoadingProps {
  text?: string
}

export default function Loading({ text = 'Memuat data...' }: LoadingProps) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}

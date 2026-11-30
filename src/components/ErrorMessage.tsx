import Button from './Button'

interface ErrorMessageProps {
  message: string
  refetch: () => void
}

export default function ErrorMessage({ message, refetch }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>
      <Button type="button" variant="primary" onClick={refetch}>
        Coba Lagi
      </Button>
    </div>
  )
}

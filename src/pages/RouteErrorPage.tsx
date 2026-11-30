import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'

export default function RouteErrorPage() {
  const error = useRouteError()
  const pesan = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Terjadi kesalahan tak terduga.'

  return (
    <div className="error-message" role="alert">
      <p>Halaman tidak dapat ditampilkan: {pesan}</p>
      <Link className="btn primary" to="/">
        Kembali ke beranda
      </Link>
    </div>
  )
}

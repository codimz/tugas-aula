import { createBrowserRouter } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import AboutPage from './pages/AboutPage'
import AjukanPage from './pages/AjukanPage'
import AulaDetailPage from './pages/AulaDetailPage'
import AulaListPage from './pages/AulaListPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PeminjamanDetailPage from './pages/PeminjamanDetailPage'
import PeminjamanListPage from './pages/PeminjamanListPage'
import RouteErrorPage from './pages/RouteErrorPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      errorElement: <RouteErrorPage />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'peminjaman', element: <PeminjamanListPage /> },
        { path: 'peminjaman/:id', element: <PeminjamanDetailPage /> },
        { path: 'aula', element: <AulaListPage /> },
        { path: 'aula/:id', element: <AulaDetailPage /> },
        { path: 'ajukan', element: <AjukanPage /> },
        { path: 'tentang', element: <AboutPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename },
)

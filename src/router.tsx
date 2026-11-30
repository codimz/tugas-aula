import { createBrowserRouter } from 'react-router-dom'
import App from './components/App'
import PeminjamanDetailPage from './pages/PeminjamanDetailPage'
import PeminjamanListPage from './pages/PeminjamanListPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter(
  [
    { path: '/', element: <App /> },
    { path: '/peminjaman', element: <PeminjamanListPage /> },
    { path: '/peminjaman/:id', element: <PeminjamanDetailPage /> },
    { path: '*', element: <App /> },
  ],
  { basename },
)

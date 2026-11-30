import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/tugas-aula/' membuat hasil build siap ditaruh di sub-folder portofolio.
export default defineConfig({
  base: '/tugas-aula/',
  plugins: [react()],
})

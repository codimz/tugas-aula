import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' membuat hasil build bisa ditaruh di sub-folder website
// (mis. https://ali-blush.vercel.app/tugas-kuliah/) maupun di root domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})

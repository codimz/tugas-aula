import { defineConfig } from 'vite'

// base './' membuat hasil build bisa ditaruh di sub-folder website
// (mis. https://ali-blush.vercel.app/tugas-kuliah/) maupun di root domain.
export default defineConfig({
  base: './',
})

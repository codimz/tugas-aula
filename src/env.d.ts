/// <reference types="vite/client" />

// Memberi tipe pada environment variable agar autocomplete & type-check bekerja.
interface ImportMetaEnv {
  readonly VITE_APP_NAME: string
  readonly VITE_APP_VERSION: string
  readonly VITE_APP_AUTHOR: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

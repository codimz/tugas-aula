// ===== Tipe data kegiatan seni & olahraga HIMATIF =====
export type Category = 'seni' | 'olahraga'
export type EventStatus = 'rencana' | 'dibuka' | 'selesai'
export type FilterValue = 'semua' | Category | EventStatus

// Interface: satu kegiatan dalam daftar.
export interface EventItem {
  id: number
  title: string
  category: Category
  date: string        // format YYYY-MM-DD
  time: string        // format HH:mm
  location: string
  description: string
  quota: number
  participants: number
  registered: boolean
  status: EventStatus
}

// Data dari formulir: belum punya id, jumlah peserta, dan status.
export interface EventInput {
  title: string
  category: Category
  date: string
  time: string
  location: string
  description: string
  quota: number
}

import type { Category, EventStatus, FilterValue } from '../types'

// Label Bahasa Indonesia untuk nilai union yang dipakai di UI.
export const categoryLabel: Record<Category, string> = {
  seni: 'Seni',
  olahraga: 'Olahraga',
}

export const statusLabel: Record<EventStatus, string> = {
  rencana: 'Rencana',
  dibuka: 'Pendaftaran Dibuka',
  selesai: 'Selesai',
}

export const filterLabel: Record<FilterValue, string> = {
  semua: 'Semua',
  seni: 'Seni',
  olahraga: 'Olahraga',
  rencana: 'Rencana',
  dibuka: 'Dibuka',
  selesai: 'Selesai',
}

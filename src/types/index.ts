export const BATAS_ID_LOKAL = 100

export type StatusPeminjaman = 'menunggu' | 'disetujui' | 'ditolak'

export type KategoriKegiatan = 'seminar' | 'rapat' | 'workshop' | 'lomba'

export interface ApiPost {
  userId: number
  id: number
  title: string
  body: string
}

export interface ApiUser {
  id: number
  name: string
  username: string
  email: string
  phone: string
  company: {
    name: string
  }
}

export interface Aula {
  id: number
  nama: string
  kapasitas: number
  lokasi: string
  fasilitas: string[]
  deskripsi: string
}

export interface Peminjaman {
  id: number
  kegiatan: string
  keperluan: string
  peminjam: {
    id: number
    nama: string
    email: string
    telepon: string
    organisasi: string
  }
  aulaId: number
  tanggal: string
  jamMulai: string
  jamSelesai: string
  jumlahPeserta: number
  kategori: KategoriKegiatan
  status: StatusPeminjaman
}

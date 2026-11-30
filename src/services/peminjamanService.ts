import type { ApiPost, ApiUser, KategoriKegiatan, Peminjaman, StatusPeminjaman } from '../types/index'
import { request } from './api'

export interface PeminjamanPayload {
  kegiatan: string
  keperluan: string
  peminjamId: number
  aulaId: number
  tanggal: string
  jamMulai: string
  jamSelesai: string
  jumlahPeserta: number
  kategori: KategoriKegiatan
}

const daftarKategori: KategoriKegiatan[] = ['seminar', 'rapat', 'workshop', 'lomba']
const daftarStatus: StatusPeminjaman[] = ['menunggu', 'disetujui', 'ditolak']

interface TurunanPeminjaman {
  aulaId: number
  tanggal: string
  jamMulai: string
  jamSelesai: string
  jumlahPeserta: number
  kategori: KategoriKegiatan
  status: StatusPeminjaman
}

function duaDigit(nilai: number): string {
  return String(nilai).padStart(2, '0')
}

function turunanDariId(id: number): TurunanPeminjaman {
  const jamMulai = 8 + (id % 8)
  const tanggal = new Date(Date.UTC(2026, 11, 1 + (id % 28))).toISOString().slice(0, 10)

  return {
    aulaId: (id % 5) + 1,
    tanggal,
    jamMulai: `${duaDigit(jamMulai)}:00`,
    jamSelesai: `${duaDigit(jamMulai + 2)}:00`,
    jumlahPeserta: 10 + ((id * 7) % 80),
    kategori: daftarKategori[id % daftarKategori.length],
    status: daftarStatus[id % daftarStatus.length],
  }
}

function mapPeminjam(user: ApiUser | undefined, userId: number): Peminjaman['peminjam'] {
  return {
    id: user?.id ?? userId,
    nama: user?.name ?? 'Peminjam tidak diketahui',
    email: user?.email ?? '-',
    telepon: user?.phone ?? '-',
    organisasi: user?.company?.name ?? '-',
  }
}

function mapPostKePeminjaman(post: ApiPost, user?: ApiUser): Peminjaman {
  return {
    id: post.id,
    kegiatan: post.title,
    keperluan: post.body,
    peminjam: mapPeminjam(user, post.userId),
    ...turunanDariId(post.id),
  }
}

export async function getPeminjamanList(signal?: AbortSignal): Promise<Peminjaman[]> {
  const [posts, users] = await Promise.all([
    request<ApiPost[]>('/posts', { signal }),
    request<ApiUser[]>('/users', { signal }),
  ])

  const userById = new Map(users.map((user) => [user.id, user]))
  return posts.map((post) => mapPostKePeminjaman(post, userById.get(post.userId)))
}

export async function getPeminjamanById(id: number, signal?: AbortSignal): Promise<Peminjaman> {
  const post = await request<ApiPost>(`/posts/${id}`, { signal })
  const user = await request<ApiUser>(`/users/${post.userId}`, { signal })

  return mapPostKePeminjaman(post, user)
}

// JSONPlaceholder hanya mengembalikan hasil tiruan; pengajuan tidak tersimpan permanen.
export async function submitPeminjaman(data: PeminjamanPayload): Promise<Peminjaman> {
  const hasil = await request<ApiPost>('/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: data.kegiatan,
      body: data.keperluan,
      userId: data.peminjamId,
    }),
  })

  return {
    id: hasil.id,
    kegiatan: hasil.title,
    keperluan: hasil.body,
    peminjam: {
      id: data.peminjamId,
      nama: 'Peminjam baru',
      email: '-',
      telepon: '-',
      organisasi: '-',
    },
    aulaId: data.aulaId,
    tanggal: data.tanggal,
    jamMulai: data.jamMulai,
    jamSelesai: data.jamSelesai,
    jumlahPeserta: data.jumlahPeserta,
    kategori: data.kategori,
    status: 'menunggu',
  }
}

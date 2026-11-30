import type { Aula, Peminjaman } from '../types/index'

export interface PeminjamanFormValues {
  nama: string
  organisasi: string
  email: string
  kegiatan: string
  keperluan: string
  aulaId: string
  tanggal: string
  jamMulai: string
  jamSelesai: string
  jumlahPeserta: string
}

export type PeminjamanFormErrors = Partial<Record<keyof PeminjamanFormValues, string>>

export function wajibDiisi(value: string, label: string): string | undefined {
  return value.trim() ? undefined : `${label} wajib diisi.`
}

export function panjangMinimal(value: string, minimum: number, label: string): string | undefined {
  return value.trim().length >= minimum ? undefined : `${label} minimal ${minimum} karakter.`
}

export function emailValid(value: string): string | undefined {
  const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return pola.test(value.trim()) ? undefined : 'Format email tidak valid.'
}

export function todayISO(): string {
  const sekarang = new Date()
  const lokal = new Date(sekarang.getTime() - sekarang.getTimezoneOffset() * 60_000)
  return lokal.toISOString().slice(0, 10)
}

export function tanggalTidakSebelumHariIni(value: string): string | undefined {
  return value >= todayISO() ? undefined : 'Tanggal tidak boleh sebelum hari ini.'
}

export function jamSelesaiSetelahMulai(selesai: string, mulai: string): string | undefined {
  return selesai > mulai ? undefined : 'Jam selesai harus setelah jam mulai.'
}

export function jumlahMinimalSatu(value: string): string | undefined {
  const jumlah = Number(value)
  return Number.isInteger(jumlah) && jumlah >= 1 ? undefined : 'Jumlah peserta minimal 1.'
}

export function tidakMelebihiKapasitas(value: string, kapasitas: number): string | undefined {
  const jumlah = Number(value)
  return jumlah <= kapasitas
    ? undefined
    : `Jumlah peserta tidak boleh melebihi kapasitas ${kapasitas} orang.`
}

export function jadwalBentrok(
  values: PeminjamanFormValues,
  data: Peminjaman[],
): string | undefined {
  const aulaId = Number(values.aulaId)
  const bentrok = data.find(
    (item) =>
      item.aulaId === aulaId &&
      item.tanggal === values.tanggal &&
      values.jamMulai < item.jamSelesai &&
      values.jamSelesai > item.jamMulai,
  )
  return bentrok ? `Jadwal bentrok dengan pengajuan "${bentrok.kegiatan}".` : undefined
}

export function validatePeminjamanForm(
  values: PeminjamanFormValues,
  daftarAula: Aula[],
  dataPeminjaman: Peminjaman[],
): PeminjamanFormErrors {
  const errors: PeminjamanFormErrors = {}

  function catat(field: keyof PeminjamanFormValues, pesan?: string): void {
    if (pesan && !errors[field]) errors[field] = pesan
  }

  catat('nama', wajibDiisi(values.nama, 'Nama peminjam'))
  catat('organisasi', wajibDiisi(values.organisasi, 'Organisasi'))
  catat('email', wajibDiisi(values.email, 'Email'))
  catat('kegiatan', wajibDiisi(values.kegiatan, 'Nama kegiatan'))
  catat('keperluan', wajibDiisi(values.keperluan, 'Keperluan'))
  catat('aulaId', wajibDiisi(values.aulaId, 'Aula'))
  catat('tanggal', wajibDiisi(values.tanggal, 'Tanggal'))
  catat('jamMulai', wajibDiisi(values.jamMulai, 'Jam mulai'))
  catat('jamSelesai', wajibDiisi(values.jamSelesai, 'Jam selesai'))
  catat('jumlahPeserta', wajibDiisi(values.jumlahPeserta, 'Jumlah peserta'))

  if (!errors.email) catat('email', emailValid(values.email))
  if (!errors.kegiatan) catat('kegiatan', panjangMinimal(values.kegiatan, 5, 'Nama kegiatan'))
  if (!errors.keperluan) catat('keperluan', panjangMinimal(values.keperluan, 20, 'Keperluan'))
  if (!errors.tanggal) catat('tanggal', tanggalTidakSebelumHariIni(values.tanggal))
  if (!errors.jamMulai && !errors.jamSelesai) {
    catat('jamSelesai', jamSelesaiSetelahMulai(values.jamSelesai, values.jamMulai))
  }

  const aula = daftarAula.find((item) => item.id === Number(values.aulaId))
  if (!errors.aulaId && !aula) catat('aulaId', 'Aula tidak ditemukan.')
  if (!errors.jumlahPeserta) catat('jumlahPeserta', jumlahMinimalSatu(values.jumlahPeserta))
  if (!errors.jumlahPeserta && aula) {
    catat('jumlahPeserta', tidakMelebihiKapasitas(values.jumlahPeserta, aula.kapasitas))
  }
  if (!errors.aulaId && !errors.tanggal && !errors.jamMulai && !errors.jamSelesai) {
    catat('aulaId', jadwalBentrok(values, dataPeminjaman))
  }

  return errors
}

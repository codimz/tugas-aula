import type { Aula } from '../types/index'

// Data contoh untuk katalog aula; bukan data resmi Fakultas Sains dan Teknologi.
export const daftarAula: Aula[] = [
  {
    id: 1,
    nama: 'Aula 101',
    kapasitas: 40,
    lokasi: 'Gedung A, Lantai 1',
    fasilitas: ['Proyektor', 'Whiteboard', 'Sound system'],
    deskripsi: 'Aula kecil untuk rapat dan diskusi kelompok.',
  },
  {
    id: 2,
    nama: 'Aula 102',
    kapasitas: 60,
    lokasi: 'Gedung A, Lantai 2',
    fasilitas: ['Proyektor', 'Sound system', 'Kursi'],
    deskripsi: 'Aula sedang untuk seminar dan workshop mahasiswa.',
  },
  {
    id: 3,
    nama: 'Aula Seminar',
    kapasitas: 120,
    lokasi: 'Gedung B, Lantai 1',
    fasilitas: ['Proyektor', 'Mikrofon', 'Live streaming', 'Whiteboard'],
    deskripsi: 'Aula untuk seminar, talk show, dan kegiatan akademik besar.',
  },
  {
    id: 4,
    nama: 'Aula Rapat',
    kapasitas: 25,
    lokasi: 'Gedung B, Lantai 2',
    fasilitas: ['Meja rapat', 'Whiteboard', 'Video conference'],
    deskripsi: 'Ruang rapat untuk koordinasi unit dan tim kecil.',
  },
  {
    id: 5,
    nama: 'Aula Serbaguna',
    kapasitas: 200,
    lokasi: 'Gedung C, Lantai 1',
    fasilitas: ['Panggung', 'Sound system', 'Proyektor', 'Layar LED'],
    deskripsi: 'Aula besar untuk lomba, presentasi, dan acara fakultas.',
  },
]

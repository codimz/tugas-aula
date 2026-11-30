# Agenda Seni & Olahraga HIMATIF

Aplikasi contoh berbasis React untuk mengelola dan menampilkan daftar kegiatan seni serta olahraga Himpunan Mahasiswa Teknik Informatika (HIMATIF). Seluruh data kegiatan adalah **data contoh buatan**, bukan data resmi himpunan.

## Identitas
- Nama: Muhammad Ali Khadim
- NIM: 1247050095
- Prodi: Teknik Informatika
- Universitas: UIN Sunan Gunung Djati Bandung

## Fitur
- Melihat daftar kegiatan seni dan olahraga.
- Mencari kegiatan berdasarkan nama, tempat, atau deskripsi.
- Memfilter kegiatan berdasarkan bidang dan status.
- Menambah dan mengedit kegiatan lewat formulir.
- Menghapus kegiatan dengan konfirmasi.
- Mengubah status kegiatan (Rencana / Dibuka / Selesai).
- Mendaftar atau membatalkan keikutsertaan dengan pengecekan kuota.
- Menampilkan dan menyembunyikan panel informasi aplikasi.
- Statistik kegiatan, peserta, dan kegiatan yang diikuti di header.
- Tampilan responsif dengan navigasi ke bagian Tentang, Form, dan Agenda.

## Struktur folder
```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── AGENTS.md
└── src/
    ├── main.tsx              # titik masuk React
    ├── types.ts              # tipe data kegiatan
    ├── storage.ts            # helper generik localStorage
    ├── style.css             # CSS biasa (tanpa library)
    ├── env.d.ts              # tipe environment variable
    ├── data/
    │   ├── labels.ts         # label Bahasa Indonesia
    │   └── seed.ts           # data contoh kegiatan
    └── components/
        ├── App.tsx
        ├── About.tsx
        ├── Header.tsx
        ├── Footer.tsx
        ├── EventForm.tsx
        ├── EventFilters.tsx
        ├── EventList.tsx
        ├── EventCard.tsx
        ├── CategoryBadge.tsx
        ├── EmptyState.tsx
        └── InfoPanel.tsx
```

## Tabel komponen

| Komponen | Fungsi | Props |
| --- | --- | --- |
| `App` | Komponen induk; mengelola seluruh state dan handler | tidak ada |
| `About` | Menampilkan tujuan, fitur, teknologi, dan tautan | `nama`, `nim`, `prodi`, `universitas` |
| `Header` | Menampilkan judul, identitas, dan statistik | `appName`, `author`, `nim`, `identity`, `total`, `participants`, `registered` |
| `Footer` | Menampilkan versi aplikasi | `version` |
| `EventForm` | Formulir tambah/edit kegiatan | `editingEvent`, `onSubmit`, `onCancel` |
| `EventFilters` | Input pencarian dan chip filter | `search`, `filter`, `onSearchChange`, `onFilterChange` |
| `EventList` | Daftar kegiatan hasil filter | `events`, `onEdit`, `onDelete`, `onStatusChange`, `onToggleRegister` |
| `EventCard` | Kartu satu kegiatan beserta aksinya | `event`, `onEdit`, `onDelete`, `onStatusChange`, `onToggleRegister` |
| `CategoryBadge` | Badge bidang seni/olahraga (reusable) | `category` |
| `EmptyState` | Pesan saat daftar kosong (reusable) | `message?` |
| `InfoPanel` | Panel info yang bisa tampil/sembunyi | `appName`, `author`, `nim`, `identity` |

## Konsep React yang diterapkan

| Konsep | Contoh file | Penerapan |
| --- | --- | --- |
| Components | `src/components/App.tsx`, `src/components/About.tsx` | UI dipecah menjadi komponen functional |
| Props | `src/components/About.tsx`, `src/components/Header.tsx` | Identitas dan callback dikirim dari induk |
| State (`useState`) | `src/components/App.tsx`, `src/components/EventForm.tsx`, `src/components/InfoPanel.tsx` | Daftar kegiatan, field form, status panel |
| Event Handling | `src/components/EventForm.tsx`, `src/components/App.tsx` | `handleSubmit`, `handleChange`, `handleDelete`, `handleToggleRegister` |
| Conditional Rendering | `src/components/EventList.tsx`, `src/components/InfoPanel.tsx` | Daftar kosong dan info tampil/sembunyi |
| List Rendering (`map` + `key`) | `src/components/EventList.tsx`, `src/components/About.tsx` | Kartu kegiatan, daftar fitur, daftar teknologi |
| Effect (`useEffect`) | `src/components/App.tsx`, `src/components/EventForm.tsx` | Simpan ke localStorage dan sinkronisasi form |
| Reusable component | `src/components/CategoryBadge.tsx`, `src/components/EmptyState.tsx` | Dipakai di lebih dari satu tempat |

## Cara menjalankan
```bash
npm install
cp .env.example .env
npm run dev        # mode pengembangan
npm run build      # build produksi -> dist/
npm run typecheck  # cek tipe TypeScript
npm run preview    # coba hasil build
```

## Demo
https://portofolio-ali-gilt.vercel.app/tugas-react/

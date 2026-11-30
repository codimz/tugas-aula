# AGENTS.md — Peminjaman Aula FST

## Identitas
- Nama: Muhammad Ali Khadim
- NIM: 1247050095
- Prodi: Teknik Informatika, UIN Sunan Gunung Djati Bandung

## Tema aplikasi
Aplikasi **Peminjaman Aula FST** (Fakultas Sains dan Teknologi) untuk mengelola pengajuan peminjaman aula. Seluruh data adalah **DATA CONTOH**, bukan data resmi fakultas. Label tersebut wajib tampil di UI. Bahasa UI: Bahasa Indonesia.

## Status implementasi
- TAHAP 1 sampai TAHAP 8 selesai.
- Fitur utama: routing bersarang, dynamic route, daftar dengan search/filter/sort/pagination, detail by ID, form + validasi, Context API, tema, dan state loading/error/empty.
- Kode sudah direview: key unik, tanpa import/variabel tidak terpakai, tanpa console/debugger, `fetch` hanya di `services/`, dan aksesibilitas dasar terpasang.
- `npm run build`, `npm run typecheck`, dan `npm run lint` harus lolos sebelum commit.
- Demo: https://portofolio-ali-gilt.vercel.app/tugas-aula/

## Stack dan target deploy
- React + Vite + TypeScript + `react-router-dom` + CSS biasa.
- Tanpa library UI/CSS tambahan dan tanpa dependency lint baru.
- `npm run lint` adalah alias untuk `npm run typecheck`.
- Aplikasi di-host pada sub-path `/tugas-aula/`; `vite.config.ts` memakai `base: '/tugas-aula/'` dan router memakai `basename` dari `import.meta.env.BASE_URL`.

## Repository
- Repo Tugas 8: `https://github.com/codimz/tugas-aula.git`.
- Workspace aktif saat ini masih `D:\tugas-kuliah\tugas-kuliah` dengan origin `https://github.com/codimz/tugas-react.git`.
- Gunakan repo `tugas-aula` untuk Tugas 8; jangan mengirim perubahan Tugas 8 ke repo `tugas-react`.
- Pindahkan/clone ke repo baru hanya saat diminta.

## Sumber data
- `https://jsonplaceholder.typicode.com/posts` → pengajuan peminjaman: `title` = nama kegiatan, `body` = keperluan, `userId` = peminjam.
- `https://jsonplaceholder.typicode.com/users` → data peminjam: `name`, `email`, `phone`, `company.name` sebagai organisasi.
- `https://jsonplaceholder.typicode.com/posts/:id` → detailpengajuan.
- `https://jsonplaceholder.typicode.com/users/:userId` → peminjam detail pengajuan.
- `POST /posts` → submit pengajuan tiruan; tidak tersimpan permanen di JSONPlaceholder.
- Katalog 5 aula contoh disimpan lokal di `src/data/aula.ts` dan diakses lewat `src/services/aulaService.ts`.
- Mapper di `services/` menambah field turunan secara deterministik dari id: `aulaId`, `tanggal`, `jamMulai`, `jamSelesai`, `jumlahPeserta`, `kategori`, `status` (`menunggu | disetujui | ditolak`).

## Rute
- `/` — beranda
- `/peminjaman` — daftar pengajuan
- `/peminjaman/:id` — detail pengajuan
- `/aula` — katalog aula
- `/aula/:id` — detail aula
- `/ajukan` — form pengajuan
- `/tentang` — halaman tentang
- `*` — 404

Root route memakai `RootLayout` + `Outlet` + `errorElement: RouteErrorPage`. Gunakan `Link`/`NavLink` untuk navigasi tanpa reload penuh.

## Arsitektur
- `src/components/` — reusable component aktif: `Button`, `Badge`, `Card`, `Loading`, `ErrorMessage`, `EmptyState`, `SearchInput`, `SelectField`, `FormField`, `Pagination`, `Navbar`, `Footer`.
- `src/pages/` — halaman route, termasuk `RouteErrorPage`.
- `src/hooks/` — 11 custom hook, antara lain `useFetch`, `useForm`, `useGabungPeminjaman`, `usePeminjamanFilter`, `usePeminjamanFilterParams`, dan `useRingkasanHome`.
- `src/context/` — `ThemeContext` dan `PengajuanContext`.
- `src/services/` — seluruh akses API dan mapper data; `fetch` hanya di `api.ts`.
- `src/data/` — katalog aula contoh.
- `src/types/` — tipe domain.
- `src/utils/` — validator form.
- `src/index.css` — variables, reset, tema gelap, dan import CSS per komponen/halaman.

## State
- Local: menu Navbar, status submit/error/sukses AjukanPage.
- Form: `useForm`.
- Server: `useFetch` + `usePeminjaman` + `useAulaList`.
- URL: `useSearchParams` dan `useParams`.
- Global: `PengajuanContext`, `ThemeContext`.
- Persisten: `useLocalStorage`.
- Derived: `usePeminjamanFilter`, `useRingkasanHome`.
- Ref: timer navigasi di `AjukanPage`.

## Aturan komponen dan kode
- Functional component dan hooks saja; tanpa class component.
- TypeScript dengan tipe jelas; gunakan `import type`; hindari `any`.
- Beri komentar singkat berbahasa Indonesia hanya pada bagian penting yang sulit dipahami.
- Satu komponen per file `.tsx`; nama file sama dengan nama komponen.
- Pisahkan tipe, data, helper, dan akses API ke folder yang sesuai.
- Tidak ada logika filter/sort/paginasi berat di halaman; taruh di hook.
- Semua daftar JSX harus memakai key unik.
- Input/select/textarea harus punya label yang terhubung; tombol ikon harus punya `aria-label`.

## Perintah
```bash
npm install
npm run dev        # server pengembangan
npm run build      # tsc && vite build
npm run lint       # alias typecheck
npm run typecheck  # cek tipe TypeScript
npm run preview    # coba hasil build
```

## Catatan kerja
- Jangan install dependency baru tanpa bertanya.
- Jangan menjalankan `git push`.
- Sebelum commit, jalankan `npm run build` dan `npm run lint`.
- Gunakan pesan commit eksak yang diminta user.
- `PENJELASAN.html` adalah file lama yang belum dipakai aplikasi; jangan memasukkannya ke commit kecuali diminta.
- Dokumentasi utama ada di `README.md`.

# Peminjaman Aula FST - Muhammad Ali Khadim

Aplikasi React + TypeScript untuk mengelola dan menampilkan pengajuan peminjaman aula di Fakultas Sains dan Teknologi (FST). Aplikasi ini dibuat sebagai tugas kuliah dan memakai data dari JSONPlaceholder serta katalog aula lokal.

**Seluruh data yang ditampilkan adalah DATA CONTOH, bukan data resmi fakultas.** Label tersebut juga ditampilkan di antarmuka aplikasi.

Demo: https://portofolio-ali-gilt.vercel.app/tugas-aula/

## Identitas

- Nama: Muhammad Ali Khadim
- NIM: 1247050095
- Prodi: Teknik Informatika
- Universitas: UIN Sunan Gunung Djati Bandung

## Daftar API dan pemetaannya

Base URL API: `https://jsonplaceholder.typicode.com`

| Sumber data | Endpoint / file | Fungsi service | Pemetaan |
| --- | --- | --- | --- |
| JSONPlaceholder | `GET /posts` | `getPeminjamanList` | `title` menjadi `kegiatan`, `body` menjadi `keperluan`, `userId` dipetakan ke data peminjam. |
| JSONPlaceholder | `GET /users` | `getPeminjamanList` | `name`, `email`, `phone`, dan `company.name` menjadi `peminjam`. |
| JSONPlaceholder | `GET /posts/:id` | `getPeminjamanById` | Satu post dipetakan menjadi satu detail peminjaman. |
| JSONPlaceholder | `GET /users/:userId` | `getPeminjamanById` | Melengkapi identitas peminjam pada halaman detail. |
| JSONPlaceholder | `POST /posts` | `submitPeminjaman` | Submit form pengajuan bersifat tiruan; JSONPlaceholder tidak menyimpan data secara permanen. |
| data lokal | `src/data/aula.ts` | `getAulaList`, `getAulaById` | Katalog 5 aula contoh: nama, kapasitas, lokasi, fasilitas, dan deskripsi. |

Semua pemanggilan `fetch` berada di `src/services/api.ts`. Field turunan seperti `aulaId`, `tanggal`, `jamMulai`, `jamSelesai`, `jumlahPeserta`, `kategori`, dan `status` dibuat secara deterministik di `src/services/peminjamanService.ts`.

## Fitur

- Beranda dengan statistik dan 5 pengajuan terbaru.
- Daftar pengajuan dengan pencarian, filter aula/status/kategori, sorting, dan pagination.
- Detail pengajuan berdasarkan ID di URL.
- Katalog aula dan detail aula berdasarkan ID di URL.
- Form pengajuan dengan controlled input, validasi, pengecekan bentrok jadwal, dan pesan sukses.
- Pengajuan lokal tersimpan di `localStorage` melalui Context API.
- Tema terang/gelap yang tersimpan di `localStorage`.
- Loading state, error state dengan retry, dan empty state.
- Navigasi client-side dengan layout, nested route, dynamic route, dan halaman 404.
- Tampilan responsif dengan navbar sticky dan menu hamburger pada layar kecil.
- Aksesibilitas dasar: label terhubung, `aria-invalid`, `aria-describedby`, `aria-label`, `aria-pressed`, `aria-busy`, dan fokus yang jelas.

## Struktur folder

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── AGENTS.md
├── README.md
└── src/
    ├── main.tsx
    ├── router.tsx
    ├── index.css
    ├── env.d.ts
    ├── types/
    │   └── index.ts
    ├── data/
    │   └── aula.ts
    ├── utils/
    │   └── validators.ts
    ├── services/
    │   ├── api.ts
    │   ├── aulaService.ts
    │   └── peminjamanService.ts
    ├── hooks/
    │   ├── useAulaList.ts
    │   ├── useDebounce.ts
    │   ├── useFetch.ts
    │   ├── useForm.ts
    │   ├── useGabungPeminjaman.ts
    │   ├── useLocalStorage.ts
    │   ├── usePeminjaman.ts
    │   ├── usePeminjamanByAula.ts
    │   ├── usePeminjamanFilter.ts
    │   ├── usePeminjamanFilterParams.ts
    │   └── useRingkasanHome.ts
    ├── context/
    │   ├── PengajuanContext.tsx
    │   └── ThemeContext.tsx
    ├── layouts/
    │   ├── RootLayout.tsx
    │   └── RootLayout.css
    ├── components/
    │   ├── Badge.tsx + Badge.css
    │   ├── Button.tsx + Button.css
    │   ├── Card.tsx + Card.css
    │   ├── EmptyState.tsx + EmptyState.css
    │   ├── ErrorMessage.tsx + ErrorMessage.css
    │   ├── Footer.tsx + Footer.css
    │   ├── FormField.tsx + FormField.css
    │   ├── Loading.tsx + Loading.css
    │   ├── Navbar.tsx + Navbar.css
    │   ├── Pagination.tsx + Pagination.css
    │   ├── SearchInput.tsx + SearchInput.css
    │   └── SelectField.tsx + SelectField.css
    └── pages/
        ├── AboutPage.tsx + AboutPage.css
        ├── AjukanPage.tsx + AjukanPage.css
        ├── AulaDetailPage.tsx
        ├── AulaListPage.tsx + AulaListPage.css
        ├── HomePage.tsx + HomePage.css
        ├── NotFoundPage.tsx + NotFoundPage.css
        ├── PeminjamanDetailPage.tsx + PeminjamanDetailPage.css
        ├── PeminjamanListPage.tsx + PeminjamanListPage.css
        └── RouteErrorPage.tsx
```

`src/index.css` berisi CSS variables, reset, tema gelap, dan import seluruh CSS komponen/halaman.

## Tabel routing

Aplikasi di-host dengan `basename` `/tugas-aula/`.

| Path | Jenis route | Halaman | Keterangan |
| --- | --- | --- | --- |
| `/` | Index, child dari layout | `HomePage` | Beranda dan ringkasan pengajuan. |
| `/peminjaman` | Static, child dari layout | `PeminjamanListPage` | Daftar, search, filter, sort, pagination. |
| `/peminjaman/:id` | Dynamic, child dari layout | `PeminjamanDetailPage` | Detail pengajuan berdasarkan ID. |
| `/aula` | Static, child dari layout | `AulaListPage` | Katalog aula. |
| `/aula/:id` | Dynamic, child dari layout | `AulaDetailPage` | Detail aula dan pengajuan terkait. |
| `/ajukan` | Static, child dari layout | `AjukanPage` | Form pengajuan baru. |
| `/tentang` | Static, child dari layout | `AboutPage` | Informasi aplikasi dan identitas. |
| `*` | Catch-all | `NotFoundPage` | Halaman 404. |
| root layout | Nested route + `errorElement` | `RootLayout`, `RouteErrorPage` | Navbar, Footer, `Outlet`, dan fallback error route. |

## Jenis state dan lokasinya

| Jenis state | Lokasi | Contoh penggunaan |
| --- | --- | --- |
| Local UI state | `src/components/Navbar.tsx`, `src/pages/AjukanPage.tsx` | Menu buka/tutup, status submit, error submit, pesan sukses. |
| Form state | `src/hooks/useForm.ts`, `src/pages/AjukanPage.tsx` | Input terkontrol, `errors`, `touched`, `handleChange`, `handleBlur`. |
| Server/cache state | `src/hooks/useFetch.ts`, `src/hooks/usePeminjaman.ts`, `src/hooks/useAulaList.ts` | Data posts/users, `loading`, `error`, `refetch`. |
| URL state | `src/hooks/usePeminjamanFilterParams.ts`, `useParams` di halaman detail | `q`, `aula`, `status`, `kategori`, `sort`, `order`, `page`, dan `id`. |
| Global Context state | `src/context/PengajuanContext.tsx`, `src/context/ThemeContext.tsx` | Pengajuan lokal dan tema aplikasi. |
| Persisted state | `src/hooks/useLocalStorage.ts` | `pengajuan-aula-fst-v1`, `tema-aula-fst-v1`. |
| Derived state | `src/hooks/usePeminjamanFilter.ts`, `src/hooks/useRingkasanHome.ts` | Filter/sort/paginate dan statistik beranda. |
| Ref state | `src/pages/AjukanPage.tsx` | Menyimpan timer navigasi agar bisa dibersihkan saat unmount. |

## Daftar custom hook

| Hook | Fungsi |
| --- | --- |
| `useFetch<T>` | Fetch generik dengan `AbortController`, `loading`, `error`, dan `refetch`. |
| `useDebounce<T>` | Menunda perubahan nilai, dipakai untuk pencarian. |
| `useLocalStorage<T>` | State React yang disinkronkan ke `localStorage`. |
| `useForm<T>` | Form terkontrol dengan `values`, `errors`, `touched`, `handleChange`, `handleBlur`, dan `reset`. |
| `usePeminjaman` | Mengambil daftar peminjaman melalui service. |
| `useAulaList` | Mengambil katalog aula melalui service. |
| `useGabungPeminjaman` | Menggabungkan data server dan pengajuan lokal tanpa duplikat ID. |
| `usePeminjamanByAula` | Memfilter pengajuan berdasarkan `aulaId`. |
| `usePeminjamanFilter` | Filter, sorting, dan pagination pengajuan. |
| `usePeminjamanFilterParams` | Membaca dan menulis filter ke URL secara terdebounce. |
| `useRingkasanHome` | Statistik beranda dan 5 pengajuan terbaru. |

Komponen reusable aktif: `Button`, `Badge`, `Card`, `Loading`, `ErrorMessage`, `EmptyState`, `SearchInput`, `SelectField`, `FormField`, `Pagination`, `Navbar`, dan `Footer`.

## Checklist pemenuhan syarat tugas

| No | Syarat | Pemenuhan | Bukti |
| --- | --- | --- | --- |
| 1 | Minimal 3 halaman | Ya | 8 halaman aktif: beranda, daftar/detail peminjaman, daftar/detail aula, form, tentang, dan 404. |
| 2 | Dynamic route | Ya | `/peminjaman/:id` dan `/aula/:id` memakai `useParams`. |
| 3 | Nested route | Ya | `RootLayout` memakai `Outlet`; semua halaman adalah child route; root memiliki `errorElement`. |
| 4 | 5 jenis state | Ya | Local, form, server, URL, Context, localStorage, derived, dan ref seperti pada tabel state. |
| 5 | Loading/error/empty | Ya | `Loading`, `ErrorMessage` dengan retry, dan `EmptyState` dipakai di halaman. |
| 6 | Folder services | Ya | `src/services/api.ts`, `aulaService.ts`, `peminjamanService.ts`; satu-satunya `fetch` ada di `api.ts`. |
| 7 | Search/filter/sort/pagination | Ya | `usePeminjamanFilterParams` + `usePeminjamanFilter` + komponen `SearchInput`, `SelectField`, `Pagination`. |
| 8 | Detail by ID | Ya | `PeminjamanDetailPage` dan `AulaDetailPage` membaca ID dari URL dan memvalidasinya. |
| 9 | Form + validasi | Ya | `AjukanPage`, `useForm`, `src/utils/validators.ts`, termasuk pengecekan jadwal bentrok. |
| 10 | Minimal 5 reusable component | Ya | 12 komponen reusable aktif di `src/components/`. |
| 11 | Minimal 1 custom hook | Ya | 11 custom hook di `src/hooks/`. |
| 12 | Context API | Ya | `ThemeContext` dan `PengajuanContext` dipasang di `src/main.tsx`. |
| 13 | Struktur folder | Ya | `components/`, `pages/`, `hooks/`, `services/`, `context/`, `layouts/`, `data/`, `types/`, dan `utils/`. |
| 14 | Review kualitas | Ya | Key unik, tanpa import/variabel mati, tanpa console/debugger, fetch hanya di services, tipe TS jelas, aksesibilitas dasar terpasang. |

## Cara menjalankan

```bash
npm install
npm run dev        # server pengembangan
npm run build      # tsc && vite build
npm run lint       # alias typecheck; tanpa dependency ESLint baru
npm run typecheck  # cek tipe TypeScript
npm run preview    # coba hasil build
```

## Demo

https://portofolio-ali-gilt.vercel.app/tugas-aula/

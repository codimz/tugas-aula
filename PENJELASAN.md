# Penjelasan Aplikasi: Peminjaman Aula FST

## 1. Gambaran aplikasi
Aplikasi contoh berbasis React + TypeScript + Vite untuk mengelola pengajuan peminjaman aula FST. Pengguna dapat melihat daftar dan detail peminjaman, melihat katalog aula, mencari/filter/sort data, mengajukan peminjaman baru, serta mengubah status pengajuan lokal. Dibuat oleh Muhammad Ali Khadim (1247050095), Teknik Informatika, UIN Sunan Gunung Djati Bandung. Seluruh data adalah **DATA CONTOH**, bukan data resmi fakultas.

## 2. Struktur folder

| Folder/file | Isi |
| --- | --- |
| `src/components/` | 12 komponen reusable beserta CSS-nya. |
| `src/context/` | `ThemeContext` dan `PengajuanContext`. |
| `src/data/aula.ts` | 5 data aula lokal. |
| `src/hooks/` | 11 custom hook. |
| `src/layouts/RootLayout.tsx` | Layout utama: `Navbar`, `Outlet`, `Footer`. |
| `src/pages/` | 9 halaman/route element. |
| `src/services/` | `api.ts`, `aulaService.ts`, `peminjamanService.ts`. |
| `src/types/index.ts` | Tipe `Aula`, `Peminjaman`, API, dan konstanta. |
| `src/utils/validators.ts` | Validasi formulir peminjaman. |
| `src/router.tsx`, `src/main.tsx` | Router dan titik masuk aplikasi. |
| `src/index.css` | Reset, variabel tema, utilitas, dan import CSS. |

## 3. Routing dan halaman
`src/router.tsx` memakai `createBrowserRouter` dengan `basename = import.meta.env.BASE_URL.replace(/\/$/, '')`, sehingga aplikasi siap dipasang di `/tugas-aula/`.

| Path | Halaman |
| --- | --- |
| `/` | `HomePage` (ringkasan dan pengajuan terbaru) |
| `/peminjaman` | `PeminjamanListPage` |
| `/peminjaman/:id` | `PeminjamanDetailPage` |
| `/aula` | `AulaListPage` |
| `/aula/:id` | `AulaDetailPage` |
| `/ajukan` | `AjukanPage` |
| `/tentang` | `AboutPage` |
| `*` | `NotFoundPage` |

Semua halaman adalah child dari `RootLayout` (nested route). Root memiliki `errorElement: <RouteErrorPage />`; detail memakai `useParams`.

## 4. Daftar komponen dan props

| Komponen | Props utama |
| --- | --- |
| `Badge` | `label`, `type?` |
| `Button` | `children`, `variant?`, properti `<button>` lain |
| `Card` | `title?`, `children`, `footer?` |
| `EmptyState` | `message?`, `actionLabel?`, `onAction?` |
| `ErrorMessage` | `message`, `refetch?` |
| `Footer` | tanpa props |
| `FormField` | `label`, `error?`, `children` |
| `Loading` | `text?` |
| `Navbar` | tanpa props; memakai `useTheme` |
| `Pagination` | `page`, `total`, `perPage?`, `onChange` |
| `SearchInput` | `value`, `onChange`, `placeholder?` |
| `SelectField` | `label`, `value`, `options`, `onChange`, `error?` |

Komponen ini dipakai ulang di layout, halaman daftar/detail, dan formulir.

## 5. Contoh penggunaan props
`AjukanPage` meneruskan `label`, `error`, dan input ke `FormField`; `FormField` menambahkan `id`, `aria-invalid`, dan `aria-describedby`.

```tsx
<FormField label="Nama peminjam" error={errors.nama}>
  <input name="nama" value={values.nama} onChange={handleChange} onBlur={handleBlur} required />
</FormField>
<Button type="submit" variant="primary" disabled={mengirim}>
  Kirim Pengajuan
</Button>
```

Contoh lain: `ErrorMessage` menerima `message` + `refetch`, dan `Pagination` menerima `page`, `total`, serta `onChange`.

## 6. State management

| Jenis state | Lokasi contoh |
| --- | --- |
| Lokal | `mengirim`, `errorKirim`, `sukses` di `AjukanPage`; `open` di `Navbar` |
| Form | `useForm`: `values`, `errors`, `touched`, `handleChange`, `handleBlur`, `reset` |
| Server | `useFetch` melalui `usePeminjaman` dan `useAulaList` |
| URL | `useSearchParams`: `q`, `aula`, `status`, `kategori`, `sort`, `order`, `page` |
| Context | `ThemeContext` (`tema`, `toggleTema`) dan `PengajuanContext` (`pengajuan`, `tambah`, `hapus`, `ubahStatus`) |
| localStorage | `tema-aula-fst-v1` dan `pengajuan-aula-fst-v1` lewat `useLocalStorage` |
| Turunan | `usePeminjamanFilter`, `useRingkasanHome`, `useGabungPeminjaman` |
| Ref | `timerNavigasi` di `AjukanPage`, dibersihkan saat unmount |

`ThemeProvider` → `PengajuanProvider` → `RouterProvider` dipasang berurutan di `src/main.tsx`.

## 7. Event handling
- `onChange`: input/select/textarea memakai `handleChange` dari `useForm`; `SearchInput` memanggil `setParam('q', value)`; `SelectField` memanggil `setParam(key, value)`.
- `onBlur`: `handleBlur` menandai field sebagai `touched`.
- `onClick`: menu dan tombol tema di `Navbar`, tombol "Coba Lagi" di `ErrorMessage`, dan navigasi halaman di `Pagination`.
- `onSubmit`: `AjukanPage.handleSubmit` memanggil `preventDefault()`, lalu `submitForm()`: validasi → `submitPeminjaman` → `tambahPengajuan` → navigasi setelah 700 ms.

## 8. Conditional dan list rendering
Render bersyarat dipakai untuk `loading`, `error`, data kosong, pesan sukses, status tema, dan tombol aksi. Contoh: `{error && <ErrorMessage ... />}`, `{sukses && <p role="status">...</p>}`, serta `tema === 'gelap' ? 'Mode Terang' : 'Mode Gelap'`.

Daftar dirender dengan `map` + `key` unik: opsi aula, kartu peminjaman, tautan navigasi, dan items filter. Halaman daftar menampilkan `Loading`, `ErrorMessage`, atau `EmptyState` sesuai kondisi data.

## 9. Custom hook

| Hook | Fungsi |
| --- | --- |
| `useFetch<T>` | Fetch generik dengan `data`, `loading`, `error`, `refetch`, dan abort. |
| `useDebounce<T>` | Menunda perubahan nilai, dipakai 300 ms untuk pencarian. |
| `useLocalStorage<T>` | State React yang tersinkron ke `localStorage`. |
| `useForm<T>` | Form terkontrol + validasi + `touched`. |
| `usePeminjaman` | Mengambil daftar peminjaman dari service. |
| `useAulaList` | Mengambil katalog aula. |
| `useGabungPeminjaman` | Menggabungkan data server dan pengajuan lokal tanpa duplikat ID. |
| `usePeminjamanByAula` | Memfilter pengajuan berdasarkan `aulaId`. |
| `usePeminjamanFilter` | Filter, sorting, dan pagination; `PER_PAGE = 10`. |
| `usePeminjamanFilterParams` | Membaca/menulis filter ke URL; reset `page` saat filter berubah. |
| `useRingkasanHome` | Statistik beranda dan 5 pengajuan terbaru. |

## 10. Data fetching dan API
Satu-satunya `fetch` ada di `src/services/api.ts` lewat `request<T>(path, options)` dengan `BASE_URL = 'https://jsonplaceholder.typicode.com'`. Endpoint yang dipakai: `GET /posts`, `GET /users`, `GET /posts/:id`, `GET /users/:userId`, dan `POST /posts`.

`peminjamanService.ts` memetakan `ApiPost` + `ApiUser` menjadi `Peminjaman`, menurunkan aula/tanggal/jam/kategori/status dari ID, dan mengembalikan hasil POST tiruan. Data aula berasal dari `src/data/aula.ts` lewat `aulaService.ts`. ID pengajuan lokal dimulai dari `BATAS_ID_LOKAL + 1` (`100`).

## 11. Form dan validasi
`AjukanPage` memakai `useForm` + `validatePeminjamanForm`. Aturan di `src/utils/validators.ts`: semua field wajib diisi; email cocok dengan pola email; nama kegiatan minimal 5 karakter; keperluan minimal 20 karakter; tanggal tidak sebelum hari ini (`todayISO()`); jam selesai harus setelah jam mulai; jumlah peserta bulat, minimal 1, tidak melebihi kapasitas aula; aula harus ditemukan; dan jadwal tidak boleh bentrok pada aula + tanggal + rentang jam yang sama.

Hasil submit berstatus `menunggu`, disimpan ke `PengajuanContext`/`localStorage`, lalu halaman detail lokal dibuka. POST ke JSONPlaceholder hanya tiruan dan tidak tersimpan permanen.

## 12. Fitur interaktif dan cara menjalankan
Fitur: pencarian terdebounce, filter aula/status/kategori, sorting, pagination, detail by ID, form dengan validasi, toggle tema terang/gelap, status pengajuan lokal, loading/error/empty, serta aksesibilitas dasar (`aria-label`, `role`, label formulir).

```bash
npm install
npm run dev        # server pengembangan
npm run build      # tsc && vite build
npm run lint       # alias typecheck
npm run preview    # hasil build
```

Build dipasang dengan base `/tugas-aula/` dan rewrite Vercel ke `index.html`. Demo: `https://portofolio-ali-gilt.vercel.app/tugas-aula/`. Repo: `https://github.com/codimz/tugas-aula`.

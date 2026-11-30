# Penjelasan Aplikasi: Agenda Seni & Olahraga HIMATIF

## 1. Gambaran aplikasi
Aplikasi contoh berbasis React + TypeScript + Vite untuk mengelola agenda kegiatan seni dan olahraga HIMATIF. Pengguna dapat mencari, memfilter, menambah, mengedit, menghapus, mengubah status, serta mendaftarkan peserta dengan batas kuota. Seluruh data adalah data contoh buatan, bukan data resmi himpunan, dan disimpan di `localStorage` dengan kunci `agenda-himatif-v1`.

## 2. Daftar komponen

| File | Fungsi | Props |
| --- | --- | --- |
| `src/components/App.tsx` | Induk; mengelola state dan handler utama | tidak ada |
| `src/components/About.tsx` | Menampilkan tujuan, fitur, teknologi, dan tautan | `nama`, `nim`, `prodi`, `universitas` |
| `src/components/Header.tsx` | Judul, identitas, dan statistik | `appName`, `author`, `nim`, `identity`, `total`, `participants`, `registered` |
| `src/components/EventForm.tsx` | Formulir tambah/edit kegiatan | `editingEvent`, `onSubmit`, `onCancel` |
| `src/components/EventFilters.tsx` | Input pencarian dan chip filter | `search`, `filter`, `onSearchChange`, `onFilterChange` |
| `src/components/EventList.tsx` | Daftar hasil filter dan pesan kosong | `events`, `onEdit`, `onDelete`, `onStatusChange`, `onToggleRegister` |
| `src/components/EventCard.tsx` | Satu kartu kegiatan beserta aksinya | `event`, `onEdit`, `onDelete`, `onStatusChange`, `onToggleRegister` |
| `src/components/CategoryBadge.tsx` | Badge kategori yang reusable | `category` |
| `src/components/EmptyState.tsx` | Pesan saat daftar kosong | `message?` (default: `Belum ada kegiatan yang cocok.`) |
| `src/components/InfoPanel.tsx` | Panel info yang tampil/sembunyi | `appName`, `author`, `nim`, `identity` |
| `src/components/Footer.tsx` | Menampilkan versi aplikasi | `version` (terdefinisi, belum dirender di `App`) |

## 3. Contoh penggunaan props

`App` → `EventForm` (`src/components/App.tsx`):
```tsx
<EventForm
  editingEvent={editingEvent}
  onSubmit={handleSubmit}
  onCancel={handleCancel}
/>
```

`App` → `EventList`, lalu `EventList` meneruskan props yang sama ke `EventCard`:
```tsx
<EventList
  events={visibleEvents}
  onEdit={(id) => setEditingId(id)}
  onDelete={handleDelete}
  onStatusChange={handleStatusChange}
  onToggleRegister={handleToggleRegister}
/>
```

`App` → `Header`:
```tsx
<Header
  appName="Agenda Seni & Olahraga HIMATIF"
  author="Muhammad Ali Khadim"
  nim="1247050095"
  identity="Teknik Informatika, UIN Sunan Gunung Djati Bandung"
  total={events.length}
  participants={totalParticipants}
  registered={followedEvents}
/>
```

## 4. Semua `useState`

| File | State | Fungsi |
| --- | --- | --- |
| `App.tsx` | `events` | Daftar kegiatan dari `localStorage`/`seedEvents` |
| `App.tsx` | `editingId` | Id kegiatan yang sedang diedit; `null` berarti mode tambah |
| `App.tsx` | `search` | Kata kunci pencarian |
| `App.tsx` | `filter` | Filter aktif (`semua`, kategori, atau status) |
| `EventForm.tsx` | `form` | Objek `EventInput` berisi field formulir terkontrol |
| `InfoPanel.tsx` | `open` | Menampilkan atau menyembunyikan panel info |

`useEffect` di `App.tsx` menyimpan `events` ke `localStorage`; `useEffect` di `EventForm.tsx` menyinkronkan `form` saat `editingEvent` berubah.

## 5. Event handling

- `onSubmit`: `EventForm` memakai `<form onSubmit={handleSubmit}>`; handler memanggil `e.preventDefault()`, memvalidasi judul/lokasi, memanggil `onSubmit`, lalu mereset form jika mode tambah.
- `onChange`: `EventForm` memakai `handleChange` untuk semua input/select/textarea berdasarkan `name`; `EventFilters` memakai `handleSearch` → `onSearchChange(e.target.value)`; `EventCard` memakai `onChange` pada `<select>` status → `onStatusChange(event.id, e.target.value as EventStatus)`.
- `onClick`: chip filter memanggil `onFilterChange(option)`; tombol `EventCard` memanggil `onToggleRegister`, `onEdit`, dan `onDelete`; tombol `InfoPanel` memanggil `handleToggle` yang membalik `open`; tombol Batal di `EventForm` memanggil `onCancel`.

## 6. Conditional dan list rendering

Conditional rendering:
```tsx
if (events.length === 0) {
  return <EmptyState />
}
```
```tsx
{open && (
  <div className="info-body">
    <p>{appName} dibuat sebagai contoh aplikasi React untuk tugas Pengembangan Aplikasi Web.</p>
    <p>{author} · NIM {nim} · {identity}</p>
    <p>Seluruh data kegiatan adalah data contoh buatan, bukan data resmi HIMATIF.</p>
  </div>
)}
```
`EventForm` juga memakai `editingEvent ? 'Edit kegiatan' : 'Tambah kegiatan'` serta `editingEvent && <button onClick={onCancel}>Batal</button>`.

List rendering dengan `map` + `key`:
```tsx
{events.map((event) => (
  <EventCard
    key={event.id}
    event={event}
    onEdit={onEdit}
    onDelete={onDelete}
    onStatusChange={onStatusChange}
    onToggleRegister={onToggleRegister}
  />
))}
```
Pola `map` + `key` yang sama dipakai untuk `options` di `EventFilters`, status di `EventCard`, serta `features`/`technologies` di `About`.

## 7. Fitur interaktif
Menambah dan mengedit kegiatan, menghapus dengan konfirmasi, mengubah status, mendaftar/batal peserta dengan pengecekan kuota, mencari dan memfilter kegiatan, menampilkan/menyembunyikan panel info, serta statistik kegiatan/peserta yang dihitung dari state.

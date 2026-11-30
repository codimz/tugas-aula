# AGENTS.md — Agenda Seni & Olahraga HIMATIF

## Tema aplikasi
Aplikasi contoh untuk mengelola dan menampilkan kegiatan seni serta olahraga Himpunan Mahasiswa Teknik Informatika (HIMATIF). Seluruh data kegiatan adalah **data contoh buatan**, bukan data resmi himpunan.

## Identitas
- Nama: Muhammad Ali Khadim
- NIM: 1247050095
- Prodi: Teknik Informatika, UIN Sunan Gunung Djati Bandung

## Stack
React + Vite + TypeScript + CSS biasa. Tidak memakai library UI/CSS tambahan. Data disimpan di `localStorage` dengan key `agenda-himatif-v1`.

## Aturan komponen
- Functional component dan hooks saja; tanpa class component.
- Satu komponen per file `.tsx` di `src/components/`, nama file sama dengan nama komponen.
- Data/callback masuk lewat props; state lokal memakai `useState`; efek memakai `useEffect`.
- Beri komentar singkat berbahasa Indonesia pada props, state, dan event handler.
- Tipe, data contoh, dan helper non-komponen diletakkan di `src/types.ts`, `src/data/`, dan `src/storage.ts`.

## Perintah
```bash
npm install
npm run dev        # server pengembangan
npm run build      # tsc && vite build -> dist/
npm run typecheck  # tsc --noEmit
npm run preview    # coba hasil build
```

## Catatan kerja
- Jangan install dependency baru tanpa bertanya.
- Jangan menjalankan `git push`.
- Demo: https://portofolio-ali-gilt.vercel.app/tugas-react/

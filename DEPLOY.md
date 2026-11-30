# Deploy ke sub-path `/tugas-aula/`

Aplikasi dibangun dengan `base: '/tugas-aula/'` dan router memakai `basename` dari `import.meta.env.BASE_URL` tanpa trailing slash. Hasil build siap ditempatkan di sub-folder portofolio.

## 1. Build

```powershell
Set-Location "D:\tugas-kuliah\tugas-kuliah"
npm run build
```

Hasil build ada di `D:\tugas-kuliah\tugas-kuliah\dist`.

## 2. Salin isi `dist/` ke portofolio

Target:

```text
D:\tugas-kuliah\Portofolio-Ali\tugas-aula\
```

Gunakan `robocopy` agar seluruh isi `dist/` disalin dan folder target disamakan:

```powershell
New-Item -ItemType Directory -Force -Path "D:\tugas-kuliah\Portofolio-Ali\tugas-aula"
robocopy "D:\tugas-kuliah\tugas-kuliah\dist" "D:\tugas-kuliah\Portofolio-Ali\tugas-aula" /MIR
```

`/MIR` menghapus file lama di folder target yang tidak ada lagi di `dist/`.

Alternatif tanpa `robocopy`:

```powershell
Copy-Item -Path "D:\tugas-kuliah\tugas-kuliah\dist\*" -Destination "D:\tugas-kuliah\Portofolio-Ali\tugas-aula" -Recurse -Force
```

Struktur akhir yang diharapkan:

```text
D:\tugas-kuliah\Portofolio-Ali\
├── index.html
├── style.css
├── vercel.json
├── tugas-kuliah\
├── tugas-react\
└── tugas-aula\
    ├── index.html
    ├── favicon.svg
    └── assets\
        ├── index-*.css
        └── index-*.js
```

## 3. Konfigurasi `vercel.json`

Letakkan `vercel.json` di root repository portofolio:

```text
D:\tugas-kuliah\Portofolio-Ali\vercel.json
```

Isi untuk fallback SPA pada sub-path:

```json
{
  "rewrites": [
    {
      "source": "/tugas-aula/(.*)",
      "destination": "/tugas-aula/index.html"
    }
  ]
}
```

Jika `vercel.json` portofolio sudah punya rewrite lain, gabungkan aturan di atas ke dalam array `rewrites` yang sudah ada. File dengan ekstensi nyata seperti `/tugas-aula/assets/index-*.js` dan `.css` tetap dilayani sebagai file statis oleh Vercel sebelum fallback digunakan.

Salinan konfigurasi ini juga tersedia di `vercel.json` repository React sebagai referensi.

## 4. Uji lokal sebelum deploy

```powershell
Set-Location "D:\tugas-kuliah\tugas-kuliah"
npm run preview
```

Buka:

```text
http://localhost:4173/tugas-aula/
```

Uji yang sudah dilakukan:

- Navigasi antar halaman: beranda, daftar, detail, aula, form, tentang.
- Refresh langsung `/tugas-aula/peminjaman/5` tetap menampilkan halaman detail, bukan 404.
- URL filter seperti `/tugas-aula/peminjaman?q=rapat&status=menunggu&page=2` tetap terbuka.
- Form `/tugas-aula/ajukan` tampil dan bisa dipakai.
- Asset JS/CSS di `/tugas-aula/assets/` mengembalikan status 200.
- Console browser tidak menampilkan error.

## 5. Deploy

Deploy repository `Portofolio-Ali` ke Vercel seperti alur normal. Setelah deploy, halaman demo:

https://portofolio-ali-gilt.vercel.app/tugas-aula/

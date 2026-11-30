// Props identitas diterima dari App agar About bisa dipakai ulang.
interface AboutProps {
  nama: string
  nim: string
  prodi: string
  universitas: string
}

const features = [
  'Melihat daftar kegiatan seni dan olahraga HIMATIF',
  'Mencari dan memfilter kegiatan berdasarkan bidang atau status',
  'Menambah, mengedit, dan menghapus kegiatan',
  'Mengubah status kegiatan serta mendaftar sebagai peserta',
]

const technologies = [
  'React dengan functional component dan hooks',
  'TypeScript untuk tipe data dan interface',
  'Vite sebagai bundler dan dev server',
  'CSS biasa tanpa library UI tambahan',
  'localStorage untuk menyimpan data contoh',
]

export default function About({ nama, nim, prodi, universitas }: AboutProps) {
  return (
    <section id="tentang" className="panel about" aria-labelledby="tentang-title">
      <h2 id="tentang-title">Tentang aplikasi</h2>
      <p>
        Aplikasi ini dibuat sebagai contoh pengelolaan agenda kegiatan seni dan olahraga HIMATIF.
        Seluruh data di dalamnya adalah data contoh buatan, bukan data resmi himpunan.
      </p>
      <p>{nama} · NIM {nim} · {prodi} · {universitas}</p>

      <h3>Tujuan &amp; fitur</h3>
      {/* List rendering: setiap fitur memakai teks unik sebagai key. */}
      <ul className="about-list">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <h3>Teknologi</h3>
      <ul className="about-list">
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      <p className="about-links">
        <a href="https://portofolio-ali-gilt.vercel.app/" target="_blank" rel="noopener noreferrer">
          Portofolio
        </a>
        <a href="https://github.com/codimz/tugas-react" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </section>
  )
}

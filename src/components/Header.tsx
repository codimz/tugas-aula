// Props diterima dari App agar Header bisa dipakai ulang dengan data apa pun.
interface HeaderProps {
  appName: string
  author: string
  nim: string
  identity: string
  total: number
  participants: number
  registered: number
}

export default function Header({
  appName,
  author,
  nim,
  identity,
  total,
  participants,
  registered,
}: HeaderProps) {
  return (
    <header className="top">
      <p className="prompt">HIMATIF@agenda:~$</p>
      <h1>{appName}</h1>
      <p className="stats">{author} · NIM {nim} · {identity}</p>
      <p className="stats">
        {total} kegiatan · {participants} peserta terdaftar · {registered} kegiatan diikuti
      </p>
      <p className="disclaimer">Data contoh buatan untuk keperluan tugas, bukan data resmi HIMATIF.</p>
    </header>
  )
}

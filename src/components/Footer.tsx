// Props: versi aplikasi ditentukan oleh komponen induk.
interface FooterProps {
  version: string
}

export default function Footer({ version }: FooterProps) {
  return (
    <footer className="foot">
      v{version} · Data contoh buatan · React + TypeScript + Vite
    </footer>
  )
}

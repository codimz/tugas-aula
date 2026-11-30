import type { KategoriKegiatan, StatusPeminjaman } from '../types/index'

type BadgeType = KategoriKegiatan | StatusPeminjaman

interface BadgeProps {
  label: string
  type?: BadgeType
}

export default function Badge({ label, type }: BadgeProps) {
  return <span className={`badge badge-${type ?? 'netral'}`}>{label}</span>
}

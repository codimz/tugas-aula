import type { Category } from '../types'
import { categoryLabel } from '../data/labels'

// Props: kategori kegiatan; komponen ini reusable di kartu maupun filter.
interface CategoryBadgeProps {
  category: Category
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  return <span className={`badge badge-${category}`}>{categoryLabel[category]}</span>
}

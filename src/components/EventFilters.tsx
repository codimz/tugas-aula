import type { ChangeEvent } from 'react'
import type { FilterValue } from '../types'
import { filterLabel } from '../data/labels'

// Props dari App: nilai terkontrol dan callback saat pengguna mencari/memilih filter.
interface EventFiltersProps {
  search: string
  filter: FilterValue
  onSearchChange: (value: string) => void
  onFilterChange: (value: FilterValue) => void
}

const options: FilterValue[] = ['semua', 'seni', 'olahraga', 'rencana', 'dibuka', 'selesai']

export default function EventFilters({ search, filter, onSearchChange, onFilterChange }: EventFiltersProps) {
  // Event handler input: nilai dikirim ke state App, bukan disimpan lokal.
  function handleSearch(e: ChangeEvent<HTMLInputElement>) {
    onSearchChange(e.target.value)
  }

  return (
    <section className="panel" aria-labelledby="filter-title">
      <h2 id="filter-title">Cari &amp; filter</h2>
      <label>
        Cari kegiatan
        <input
          type="search"
          value={search}
          onChange={handleSearch}
          placeholder="Nama atau tempat"
        />
      </label>
      <div className="filters" role="group" aria-label="Filter kegiatan">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip ${filter === option ? 'active' : ''}`}
            onClick={() => onFilterChange(option)}
          >
            {filterLabel[option]}
          </button>
        ))}
      </div>
    </section>
  )
}

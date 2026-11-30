import { getPeminjamanList } from '../services/peminjamanService'
import type { Peminjaman } from '../types/index'
import { useFetch } from './useFetch'

export function usePeminjaman() {
  return useFetch<Peminjaman[]>((signal) => getPeminjamanList(signal), [])
}

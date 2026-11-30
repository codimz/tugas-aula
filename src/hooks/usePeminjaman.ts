import { getPeminjamanList } from '../services/peminjamanService'
import type { Peminjaman } from '../types/index'
import type { FetchResult } from './useFetch'
import { useFetch } from './useFetch'

export function usePeminjaman(): FetchResult<Peminjaman[]> {
  return useFetch<Peminjaman[]>((signal) => getPeminjamanList(signal), [])
}

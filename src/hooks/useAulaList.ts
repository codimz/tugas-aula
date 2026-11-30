import { getAulaList } from '../services/aulaService'
import type { Aula } from '../types/index'
import type { FetchResult } from './useFetch'
import { useFetch } from './useFetch'

export function useAulaList(): FetchResult<Aula[]> {
  return useFetch<Aula[]>(() => getAulaList(), [])
}

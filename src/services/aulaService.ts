import { daftarAula } from '../data/aula'
import type { Aula } from '../types/index'

export async function getAulaList(): Promise<Aula[]> {
  return daftarAula
}

export async function getAulaById(id: number): Promise<Aula | undefined> {
  return daftarAula.find((aula) => aula.id === id)
}

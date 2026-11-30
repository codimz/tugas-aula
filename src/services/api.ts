export const BASE_URL = 'https://jsonplaceholder.typicode.com'

export type RequestOptions = Omit<RequestInit, 'headers'> & {
  headers?: Record<string, string>
}

function buildUrl(path: string): string {
  return `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(buildUrl(path), options)

  if (!response.ok) {
    throw new Error(`Permintaan gagal: ${response.status} ${response.statusText}`)
  }

  return response.json() as Promise<T>
}

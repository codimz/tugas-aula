import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

type Tema = 'terang' | 'gelap'

interface ThemeContextValue {
  tema: Tema
  toggleTema: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useLocalStorage<Tema>('tema-aula-fst-v1', 'terang')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema)
  }, [tema])

  const toggleTema = useCallback(() => {
    setTema((prev) => (prev === 'terang' ? 'gelap' : 'terang'))
  }, [setTema])

  const value = useMemo(() => ({ tema, toggleTema }), [tema, toggleTema])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme harus dipakai di dalam ThemeProvider')
  }
  return context
}

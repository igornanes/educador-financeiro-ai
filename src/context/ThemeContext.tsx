import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Theme } from '../types'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const STORAGE_KEY = 'educador-financeiro:tema'

function getInitialTheme(): Theme {
  const salvo = window.localStorage.getItem(STORAGE_KEY)
  if (salvo === 'light' || salvo === 'dark') return salvo

  const prefereEscuro = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return prefereEscuro ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => setTheme((atual) => (atual === 'light' ? 'dark' : 'light'))

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const contexto = useContext(ThemeContext)
  if (!contexto) throw new Error('useTheme precisa ser usado dentro de um ThemeProvider')
  return contexto
}

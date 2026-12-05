import { useEffect, useState } from 'react'
import { isLocale } from '../types/portfolio'

const localeKey = 'portfolio-language'
const themeKey = 'portfolio-theme'
type Theme = 'light' | 'dark'

function read(key: string) {
  try {return localStorage.getItem(key)} catch {return null}
}
export function remember(key: string, value: string) {
  try {localStorage.setItem(key, value)} catch { /* Preference storage may be blocked. */ }
}
export function preferredLocale() {
  const saved = read(localeKey) ?? undefined
  return isLocale(saved) ? saved : 'en'
}
export function useTheme() {
  const [manual, setManual] = useState<Theme | null>(() => {
    const saved = read(themeKey)
    return saved === 'light' || saved === 'dark' ? saved : null
  })
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  const theme = manual ?? (systemDark ? 'dark' : 'light')
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return {theme, toggle: () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    remember(themeKey, next)
    setManual(next)
  }}
}

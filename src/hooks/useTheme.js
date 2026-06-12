import { useState, useEffect } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      if (saved) return saved
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  })

  useEffect(() => {
    const html = document.documentElement
    html.setAttribute('data-theme', theme)
    html.classList.add('theme-transition')
    const timer = setTimeout(() => html.classList.remove('theme-transition'), 400)
    localStorage.setItem('theme', theme)
    return () => clearTimeout(timer)
  }, [theme])

  const toggle = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

  return { theme, toggle }
}

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'lang'

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored === 'en' || stored === 'es' ? stored : 'es'
    } catch {
      return 'es'
    }
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch {}
    document.documentElement.lang = lang
  }, [lang])

  const toggle = useCallback(() => {
    setLang(prev => (prev === 'es' ? 'en' : 'es'))
  }, [])

  return { lang, toggle }
}

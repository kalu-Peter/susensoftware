import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './lang'
import type { Lang } from './lang'

const STORAGE_KEY = 'susen-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'de') return saved
  } catch {
    // Storage unavailable – fall back to the browser language.
  }
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en'
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore – the choice just won't be remembered.
    }
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

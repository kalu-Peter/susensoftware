import { createContext, useContext } from 'react'

export type Lang = 'en' | 'de'

export const LANGS: Lang[] = ['en', 'de']

export const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void } | null>(null)

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

/** Picks the dictionary for the current language. */
export function useCopy<T>(copy: Record<Lang, T>): T {
  return copy[useLang().lang]
}

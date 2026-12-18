import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

type Language = 'en' | 'fr'

const LanguageContext = createContext<{ language: Language; toggle: () => void }>({
  language: 'en',
  toggle: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const toggle = () => setLanguage((current) => (current === 'en' ? 'fr' : 'en'))

  return <LanguageContext value={{ language, toggle }}>{children}</LanguageContext>
}

export const useLanguage = () => useContext(LanguageContext)

/** Renders the English or French version of a piece of copy. */
export function T({ en, fr }: { en: ReactNode; fr: ReactNode }) {
  return useLanguage().language === 'fr' ? fr : en
}

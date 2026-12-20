import { useEffect } from 'react'
import type { ComponentType } from 'react'
import Company from './components/Company'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './components/Home'
import Minerals from './components/Minerals'
import Partner from './components/Partner'
import Scope from './components/Scope'
import Values from './components/Values'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { Router, useRouter } from './router'

type Page = { Component: ComponentType; en: string; fr: string }

const pages: Record<string, Page> = {
  '/': { Component: Home, en: 'Gold, copper and coltan in the DRC', fr: 'Or, cuivre et coltan en RDC' },
  '/company': { Component: Company, en: 'Company', fr: 'Entreprise' },
  '/production': { Component: Minerals, en: 'Production', fr: 'Production' },
  '/focus': { Component: Scope, en: 'Our focus', fr: 'Régions' },
  '/responsibility': { Component: Values, en: 'Responsibility', fr: 'Engagements' },
  '/partner': { Component: Partner, en: 'Partner with us', fr: 'Partenariats' },
}

function CurrentPage() {
  const { path } = useRouter()
  const { language } = useLanguage()
  const page = pages[path] ?? pages['/']

  useEffect(() => {
    document.title = `CIE SARL | ${page[language]}`
  }, [page, language])

  return <page.Component />
}

export default function App() {
  return (
    <Router>
      <LanguageProvider>
        <Header />
        <main>
          <CurrentPage />
        </main>
        <Footer />
      </LanguageProvider>
    </Router>
  )
}

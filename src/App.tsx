import Company from './components/Company'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Minerals from './components/Minerals'
import Partner from './components/Partner'
import Scope from './components/Scope'
import Values from './components/Values'
import { LanguageProvider } from './i18n/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <Company />
        <Minerals />
        <Scope />
        <Values />
        <Partner />
      </main>
      <Footer />
    </LanguageProvider>
  )
}

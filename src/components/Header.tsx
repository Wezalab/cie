import { useState } from 'react'
import brand from '../assets/images/brand.svg'
import { T, useLanguage } from '../i18n/LanguageContext'

export default function Header() {
  const { language, toggle } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header>
      <a href="#top">
        <img src={brand} alt="CIE SARL" />
      </a>
      <nav id="links" className={open ? 'open' : undefined} onClick={() => setOpen(false)}>
        <a href="#company">
          <T en="Company" fr="Entreprise" />
        </a>
        <a href="#minerals">
          <T en="Production" fr="Production" />
        </a>
        <a href="#scope">
          <T en="Our focus" fr="Régions" />
        </a>
        <a href="#values">
          <T en="Responsibility" fr="Engagements" />
        </a>
        <a href="#partner" className="btn">
          <T en="Partner with us ↗" fr="Partenariats ↗" />
        </a>
      </nav>
      <div className="ctrl">
        <button id="lang" onClick={toggle}>
          {language === 'fr' ? 'EN' : 'FR'}
        </button>
        <button id="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </header>
  )
}

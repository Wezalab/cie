import { useState } from 'react'
import brand from '../assets/images/brand.svg'
import { T, useLanguage } from '../i18n/LanguageContext'
import { Link } from '../router'

export default function Header() {
  const { language, toggle } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header>
      <Link to="/">
        <img src={brand} alt="CIE SARL" />
      </Link>
      <nav id="links" className={open ? 'open' : undefined} onClick={() => setOpen(false)}>
        <Link to="/">
          <T en="Home" fr="Accueil" />
        </Link>
        <Link to="/company">
          <T en="Company" fr="Entreprise" />
        </Link>
        <Link to="/production">
          <T en="Production" fr="Production" />
        </Link>
        <Link to="/focus">
          <T en="Our focus" fr="Régions" />
        </Link>
        <Link to="/responsibility">
          <T en="Responsibility" fr="Engagements" />
        </Link>
        <Link to="/partner" className="btn">
          <T en="Partner with us ↗" fr="Partenariats ↗" />
        </Link>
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

import { T } from '../i18n/LanguageContext'

export default function Footer() {
  return (
    <footer>
      <b>© CIE SARL</b>
      <a href="https://www.innovative-engineers.africa">www.innovative-engineers.africa</a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <T en="Back to top ↑" fr="Haut de page ↑" />
      </button>
      <small>
        <T
          en="AI-generated images illustrate mining themes and do not document CIE sites, personnel or equipment."
          fr="Les images générées par IA sont illustratives et ne représentent pas les sites, les équipements ou le personnel de CIE."
        />
      </small>
    </footer>
  )
}

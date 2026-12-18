import { T } from '../i18n/LanguageContext'

const provinces = [
  'Haut-Katanga',
  'Lualaba',
  'Tanganyika',
  'Maniema',
  'Kongo Central',
  'Bas-Uélé',
  'Haut-Uélé',
]

export default function Scope() {
  return (
    <article id="scope">
      <div>
        <span className="tag">
          <T en="DRC" fr="RDC" />
        </span>
        <h2>
          <T en="Seven priority provinces" fr="Sept provinces prioritaires" />
        </h2>
        <p>
          <T
            en="These provinces define our geographic focus. The operating status of any site requires separate confirmation."
            fr="Ces provinces définissent notre périmètre géographique. Le statut de chaque site doit être confirmé individuellement."
          />
        </p>
      </div>
      <ul>
        {provinces.map((province) => (
          <li key={province}>{province}</li>
        ))}
      </ul>
    </article>
  )
}

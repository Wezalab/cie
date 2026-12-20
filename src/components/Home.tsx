import { T } from '../i18n/LanguageContext'
import { Link } from '../router'
import Hero from './Hero'

const previews = [
  {
    to: '/production',
    tag: { en: 'Production', fr: 'Production' },
    title: { en: 'Our production priorities', fr: 'Trois minerais, trois priorités' },
    text: {
      en: 'How we approach recovery, processing and traceability for gold, copper and coltan.',
      fr: 'Notre approche de la récupération, du traitement et de la traçabilité pour l’or, le cuivre et le coltan.',
    },
  },
  {
    to: '/focus',
    tag: { en: 'Our focus', fr: 'Régions' },
    title: { en: 'Seven priority provinces', fr: 'Sept provinces prioritaires' },
    text: {
      en: 'From Haut-Katanga to Haut-Uélé, the provinces that define our geographic focus.',
      fr: 'Du Haut-Katanga au Haut-Uélé, les provinces qui définissent notre périmètre géographique.',
    },
  },
  {
    to: '/responsibility',
    tag: { en: 'Responsibility', fr: 'Engagements' },
    title: { en: 'What matters to us', fr: 'Nos engagements' },
    text: {
      en: 'Worker safety, responsible resource use and clear communication with local communities.',
      fr: 'Sécurité des travailleurs, gestion responsable des ressources et dialogue clair avec les communautés locales.',
    },
  },
  {
    to: '/partner',
    tag: { en: 'Partnerships', fr: 'Partenariats' },
    title: { en: 'Work with CIE SARL', fr: 'Travailler avec CIE SARL' },
    text: {
      en: 'Buyers, engineering partners and investors: prepare a brief for your CIE contact.',
      fr: 'Acheteurs, ingénieurs et investisseurs : préparez un brouillon pour votre interlocuteur chez CIE.',
    },
  },
]

export default function Home() {
  return (
    <>
      <Hero />
      <article className="previews">
        <div>
          <span className="tag">
            <T en="Our company" fr="Notre entreprise" />
          </span>
          <h2>
            <T
              en={
                <>
                  Congolese ownership.
                  <br /> A focus on production.
                </>
              }
              fr="Une entreprise minière à capitaux congolais"
            />
          </h2>
          <p>
            <T
              en="CIE SARL is an emerging Congolese-owned junior mining company producing gold, copper and coltan in the DRC."
              fr="CIE SARL est une jeune société minière à capitaux congolais, spécialisée dans la production d’or, de cuivre et de coltan en RDC."
            />
          </p>
          <Link className="btn" to="/company">
            <T en="About the company →" fr="À propos de l’entreprise →" />
          </Link>
        </div>
        <div className="cards">
          {previews.map(({ to, tag, title, text }) => (
            <Link key={to} to={to} className={to === '/partner' ? 'card dark' : 'card'}>
              <span className="tag">
                <T {...tag} />
              </span>
              <h3>
                <T {...title} />
              </h3>
              <p>
                <T {...text} />
              </p>
              <b>
                <T en="Read more →" fr="En savoir plus →" />
              </b>
            </Link>
          ))}
        </div>
      </article>
    </>
  )
}

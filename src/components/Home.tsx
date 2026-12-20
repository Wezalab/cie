import cam3 from '../assets/images/cam3.webp'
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

const facts = [
  { value: '3', en: 'minerals: gold, copper and coltan', fr: 'minerais : or, cuivre et coltan' },
  { value: '7', en: 'priority provinces in the DRC', fr: 'provinces prioritaires en RDC' },
  { value: '1', en: 'focus: production', fr: 'priorité : la production' },
]

const minerals = [
  {
    symbol: 'Au',
    name: { en: 'Gold', fr: 'Or' },
    text: {
      en: 'Comparing the gold in ore entering the plant with the gold recovered, to find processing losses.',
      fr: 'Comparer l’or contenu dans le minerai traité à l’or récupéré, pour repérer les pertes de traitement.',
    },
  },
  {
    symbol: 'Cu',
    name: { en: 'Copper', fr: 'Cuivre' },
    text: {
      en: 'Choosing the processing method by ore type and buyer specifications, recovery, energy and transport costs.',
      fr: 'Choisir le procédé selon le type de minerai, les spécifications de l’acheteur, la récupération, l’énergie et le transport.',
    },
  },
  {
    symbol: 'Ta · Nb',
    name: { en: 'Coltan', fr: 'Coltan' },
    text: {
      en: 'Measuring tantalum and niobium separately and tracing each lot from extraction to dispatch.',
      fr: 'Mesurer séparément le tantale et le niobium et suivre chaque lot de l’extraction à l’expédition.',
    },
  },
]

const provinces = ['Haut-Katanga', 'Lualaba', 'Tanganyika', 'Maniema', 'Kongo Central', 'Bas-Uélé', 'Haut-Uélé']

const commitments = [
  {
    title: { en: 'Worker safety', fr: 'Sécurité des travailleurs' },
    text: {
      en: 'Safety and responsible resource use guide our decisions.',
      fr: 'La sécurité et la gestion responsable des ressources guident nos décisions.',
    },
  },
  {
    title: { en: 'Communities', fr: 'Communautés' },
    text: {
      en: 'We aim to explain local impacts in plain language, listen to concerns and follow up.',
      fr: 'Nous voulons expliquer les impacts locaux clairement, écouter les préoccupations et en assurer le suivi.',
    },
  },
  {
    title: { en: 'Traceable lots', fr: 'Lots traçables' },
    text: {
      en: 'With partners, we agree on quality specifications, sampling methods and the records for each lot.',
      fr: 'Avec nos partenaires, nous définissons la qualité, les prélèvements et la documentation de chaque lot.',
    },
  },
]

const audiences = [
  { en: 'Mineral buyers', fr: 'Acheteurs de minerais' },
  { en: 'Technical partners', fr: 'Partenaires techniques' },
  { en: 'Investors', fr: 'Investisseurs' },
  { en: 'Local communities', fr: 'Communautés locales' },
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

      <section className="facts">
        {facts.map(({ value, en, fr }) => (
          <div key={value}>
            <strong>{value}</strong>
            <span>
              <T en={en} fr={fr} />
            </span>
          </div>
        ))}
      </section>

      <section className="band dark">
        <div className="band-head">
          <div>
            <span className="tag">
              <T en="What we produce" fr="Nos minerais" />
            </span>
            <h2>
              <T en="Three minerals, one standard" fr="Trois minerais, une même exigence" />
            </h2>
          </div>
          <Link className="btn" to="/production">
            <T en="Production priorities →" fr="Nos priorités de production →" />
          </Link>
        </div>
        <div className="tiles">
          {minerals.map(({ symbol, name, text }) => (
            <div key={symbol} className="tile">
              <span className="symbol">{symbol}</span>
              <h3>
                <T {...name} />
              </h3>
              <p>
                <T {...text} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="band" id="regions">
        <div className="band-head">
          <div>
            <span className="tag">
              <T en="Where we focus" fr="Notre périmètre" />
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
          <Link className="btn" to="/focus">
            <T en="Our focus →" fr="Nos régions →" />
          </Link>
        </div>
        <ul className="chips">
          {provinces.map((province) => (
            <li key={province}>{province}</li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="band-head">
          <div>
            <span className="tag">
              <T en="Responsible mining" fr="Exploitation responsable" />
            </span>
            <h2>
              <T en="How we work" fr="Notre façon de travailler" />
            </h2>
          </div>
          <Link className="btn" to="/responsibility">
            <T en="Our commitments →" fr="Nos engagements →" />
          </Link>
        </div>
        <ol className="tiles steps-list">
          {commitments.map(({ title, text }) => (
            <li key={title.en} className="tile">
              <h3>
                <T {...title} />
              </h3>
              <p>
                <T {...text} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta">
        <img src={cam3} alt="" loading="lazy" />
        <div>
          <span className="tag">
            <T en="Partnerships" fr="Partenariats" />
          </span>
          <h2>
            <T en="Let’s work together" fr="Travaillons ensemble" />
          </h2>
          <ul className="chips">
            {audiences.map((audience) => (
              <li key={audience.en}>
                <T {...audience} />
              </li>
            ))}
          </ul>
          <div className="actions">
            <Link className="btn" to="/partner">
              <T en="Prepare a brief →" fr="Préparer un brouillon →" />
            </Link>
            <a className="btn ghost" href="/profile.pdf" download>
              <T en="Company profile (PDF) ↓" fr="Profil de la société (PDF en anglais) ↓" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

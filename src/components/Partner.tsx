import type { SubmitEvent } from 'react'
import { T } from '../i18n/LanguageContext'

const topics = [
  { en: 'Mineral purchase', fr: 'Achat de minerais' },
  { en: 'Technical partnership', fr: 'Partenariat technique' },
  { en: 'Investment', fr: 'Investissement' },
  { en: 'Community enquiry', fr: 'Communauté locale' },
]

/** Saves the enquiry as a text file on the visitor's device; nothing is sent. */
function downloadBrief(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault()
  const values = [...new FormData(event.currentTarget).values()]
  const link = document.createElement('a')
  link.download = 'CIE-brief.txt'
  link.href = URL.createObjectURL(
    new Blob([`CIE SARL\n\n${values.join('\n\n')}`], { type: 'text/plain' }),
  )
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 2000)
}

export default function Partner() {
  return (
    <article className="dark" id="partner">
      <div>
        <span className="tag">
          <T en="Partnerships" fr="Partenariats" />
        </span>
        <h2>
          <T en="Work with CIE SARL" fr="Travailler avec CIE SARL" />
        </h2>
        <p>
          <T
            en="We welcome discussions with buyers, engineering partners and investors. Tell us which mineral interests you, your objectives and what you need to know."
            fr="Acheteurs, ingénieurs et investisseurs, précisez le minerai, vos objectifs et les informations recherchées."
          />
        </p>
        <small>
          <T
            en="Prepare a brief to share with your CIE contact. This tool saves a draft on your device and sends nothing."
            fr="Créez un brouillon à partager avec votre interlocuteur chez CIE. Aucune donnée ne sera transmise."
          />
        </small>
      </div>
      <form id="brief" onSubmit={downloadBrief}>
        <label>
          <span>
            <T en="Name and organisation" fr="Nom et organisation" />
          </span>
          <input required name="who" />
        </label>
        <label>
          <span>
            <T en="Interest" fr="Objet" />
          </span>
          <select name="topic">
            {topics.map((topic) => (
              <option key={topic.en}>
                <T {...topic} />
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>
            <T en="Your enquiry" fr="Votre demande" />
          </span>
          <textarea required name="note" />
        </label>
        <button className="btn">
          <T en="Download brief ↓" fr="Télécharger le brouillon ↓" />
        </button>
      </form>
    </article>
  )
}

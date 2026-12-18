import people from '../assets/images/people.webp'
import { T } from '../i18n/LanguageContext'

export default function Company() {
  return (
    <article id="company">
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
            en="CIE SARL is an emerging Congolese-owned junior mining company. We focus exclusively on producing gold, copper and coltan in the DRC."
            fr="CIE SARL est une jeune société minière à capitaux congolais. Notre activité se concentre exclusivement sur la production d’or, de cuivre et de coltan en RDC."
          />
        </p>
        <p>
          <T
            en="Our aim is to create lasting value for shareholders, partners and host communities through engineering excellence, operational efficiency and responsible mining."
            fr="Nous voulons créer de la valeur à long terme pour nos actionnaires, nos partenaires et les communautés locales grâce à la qualité de notre ingénierie, à l’efficacité des opérations et à une exploitation responsable."
          />
        </p>
        <a className="btn" href="/profile.pdf" download>
          <T en="Company profile (PDF) ↓" fr="Profil de la société (PDF en anglais) ↓" />
        </a>
      </div>
      <img src={people} alt="" loading="lazy" />
    </article>
  )
}

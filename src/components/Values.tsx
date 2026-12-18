import cam2 from '../assets/images/cam2.webp'
import { T } from '../i18n/LanguageContext'

export default function Values() {
  return (
    <article id="values">
      <div>
        <span className="tag">
          <T en="Responsible mining" fr="Exploitation responsable" />
        </span>
        <h2>
          <T en="What matters to us" fr="Nos engagements" />
        </h2>
        <p>
          <T
            en="Worker safety and responsible resource use guide our decisions. We aim to explain local impacts in plain language, listen to concerns and identify who will follow up."
            fr="La sécurité des travailleurs et la gestion responsable des ressources guident nos décisions. Nous souhaitons expliquer les impacts locaux dans un langage clair et assurer le suivi des préoccupations exprimées."
          />
        </p>
        <p>
          <T
            en="With partners, our priority is to agree on quality specifications, sampling methods and the records that accompany each lot."
            fr="Avec nos partenaires, nous privilégions des critères précis pour la qualité, les prélèvements et la documentation de chaque lot."
          />
        </p>
      </div>
      <img src={cam2} alt="" loading="lazy" />
    </article>
  )
}

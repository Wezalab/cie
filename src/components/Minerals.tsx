import cam1 from '../assets/images/cam1.webp'
import { T } from '../i18n/LanguageContext'

const minerals = [
  {
    name: { en: 'Gold', fr: 'Or' },
    text: {
      en: 'To identify processing losses, we aim to compare the gold content of ore entering the plant with the amount of gold recovered.',
      fr: 'Comparer la teneur en or du minerai traité à la quantité d’or récupérée aide à repérer les pertes de traitement.',
    },
  },
  {
    name: { en: 'Copper', fr: 'Cuivre' },
    text: {
      en: 'Ore type and buyer specifications guide the choice of processing method. We consider expected recovery, energy use and transport costs per tonne of contained copper.',
      fr: 'Le type de minerai et les spécifications de l’acheteur orientent le choix du procédé. Les critères comprennent la récupération, la consommation électrique et le transport par tonne de cuivre contenu.',
    },
  },
  {
    name: { en: 'Coltan', fr: 'Coltan' },
    text: {
      en: 'Our goal is to measure tantalum and niobium separately and trace each lot from extraction through weighing, sampling and dispatch.',
      fr: 'Nous visons à mesurer séparément les teneurs en tantale et en niobium et à suivre chaque lot de l’extraction à l’expédition.',
    },
  },
]

export default function Minerals() {
  return (
    <article className="dark" id="minerals">
      <img src={cam1} alt="" loading="lazy" />
      <div>
        <span className="tag">
          <T en="Production" fr="Production" />
        </span>
        <h2>
          <T en="Our production priorities" fr="Trois minerais, trois priorités" />
        </h2>
        {minerals.map(({ name, text }, i) => (
          <details key={name.en} open={i === 0}>
            <summary>
              <T {...name} />
            </summary>
            <p>
              <T {...text} />
            </p>
          </details>
        ))}
      </div>
    </article>
  )
}

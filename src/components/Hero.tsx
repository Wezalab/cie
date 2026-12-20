import { useState } from 'react'
import cam0 from '../assets/images/cam0.webp'
import cam1 from '../assets/images/cam1.webp'
import cam2 from '../assets/images/cam2.webp'
import cam3 from '../assets/images/cam3.webp'
import { T } from '../i18n/LanguageContext'
import { Link } from '../router'

const scenes = [cam0, cam1, cam2, cam3]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const move = (step: number) =>
    setIndex((current) => (current + step + scenes.length) % scenes.length)

  return (
    <section className="hero" id="top">
      <img id="scene" src={scenes[index]} alt="" />
      <span className="tag">
        <T en="Democratic Republic of the Congo" fr="République démocratique du Congo" />
      </span>
      <h1>
        <T
          en={
            <>
              Gold, copper and
              <br />
              coltan production
            </>
          }
          fr="Production d’or, de cuivre et de coltan"
        />
      </h1>
      <div>
        <Link className="btn" to="/company">
          <T en="Discover CIE SARL →" fr="Découvrir CIE SARL →" />
        </Link>
      </div>
      <div className="rail">
        <div className="steps">
          <span id="count">{`0${index + 1}`}</span>
          {scenes.map((scene, i) => (
            <i key={scene} className={i === index ? 'on' : undefined} />
          ))}
          {`0${scenes.length}`}
        </div>
        <div className="ctrl">
          <button id="prev" aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </button>
          <button id="next" aria-label="Next image" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
    </section>
  )
}

import MuseumScene from './MuseumScene'
import HeroOverlay from './HeroOverlay'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__stage">
        <div className="hero__canvas">
          <MuseumScene />
        </div>
        <HeroOverlay />
        <div className="hero__vignette" />
      </div>
    </section>
  )
}

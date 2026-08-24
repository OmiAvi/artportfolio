import { ClientOnly } from '@tanstack/react-router'
import MuseumScene from './MuseumScene'
import HeroOverlay from './HeroOverlay'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__stage">
        <div className="hero__canvas">
          {/* WebGL/three.js has no server-side renderer — only mount the
              3D scene once we're actually in the browser. */}
          <ClientOnly>
            <MuseumScene />
          </ClientOnly>
        </div>
        <HeroOverlay />
        <div className="hero__vignette" />
      </div>
    </section>
  )
}

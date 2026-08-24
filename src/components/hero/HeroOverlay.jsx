import './HeroOverlay.css'

export default function HeroOverlay() {
  return (
    <div className="hero-overlay">
      <p className="hero-overlay__kicker">A Retrospective</p>

      <div className="hero-overlay__signature">
        <h1 className="hero-overlay__name" aria-label="Yael Madjar">
          <span className="hero-overlay__name-line">YAEL</span>
          <span className="hero-overlay__name-line">MADJAR</span>
        </h1>
      </div>

      <img
        className="hero-overlay__cutout"
        src="/images/portrait/yael-cutout.png"
        alt="Yael Madjar"
      />

      <p className="hero-overlay__tagline">Art &amp; Architecture</p>

      <div className="hero-overlay__scroll">
        <span className="hero-overlay__scroll-line" />
        <span>Scroll</span>
      </div>
    </div>
  )
}

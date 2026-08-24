import { motion } from 'framer-motion'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <motion.div
        className="about__portrait"
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          className="about__portrait-photo"
          src="/images/portrait/studio-portrait.jpg"
          alt="Yael Madjar"
        />
      </motion.div>

      <motion.div
        className="about__copy"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow">About</p>
        <blockquote>
          &ldquo;I think in load paths and brushstrokes &mdash; a building
          and a painting are both just arguments about where weight should
          fall.&rdquo;
        </blockquote>
        <p className="about__bio">
          Yael Madjar works between painting and architecture, treating each
          canvas as a small building and each building as a slow painting.
          Her practice moves from oil and pigment studies to site models and
          spatial installations, held together by a single question: how does
          a structure want to be inhabited, and how does light want to fall
          across it. Replace this paragraph with Yael&rsquo;s real biography.
        </p>
        <a className="about__cv" href="#contact">
          Request CV &amp; Exhibition History &rarr;
        </a>
      </motion.div>
    </section>
  )
}

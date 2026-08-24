import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { architectureWorks } from '../data/architectureWorks'
import { generateArtworkTexture } from '../utils/texture'
import './ArchitectureSection.css'

function useThumb(item) {
  return useMemo(() => {
    if (item.image) return item.image
    const tex = generateArtworkTexture({
      palette: item.palette,
      mode: item.mode,
      seed: hashSeed(item.id),
    })
    return tex.image.toDataURL('image/jpeg', 0.85)
  }, [item])
}

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  return h || 1
}

function ArchitectureCard({ item, index }) {
  const thumb = useThumb(item)

  return (
    <motion.article
      className="arch-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="arch-card__frame">
        <img src={thumb} alt={item.title} loading="lazy" />
      </div>
      <div className="arch-card__label">
        <h3>{item.title}</h3>
        <p>{[item.type, item.year].filter(Boolean).join(' · ')}</p>
      </div>
    </motion.article>
  )
}

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="architecture">
      <div className="architecture__intro">
        <p className="eyebrow">Architecture</p>
        <h2>Sketches &amp; Builds</h2>
      </div>
      <div className="architecture__grid">
        {architectureWorks.map((item, i) => (
          <ArchitectureCard item={item} index={i} key={item.id} />
        ))}
      </div>
    </section>
  )
}

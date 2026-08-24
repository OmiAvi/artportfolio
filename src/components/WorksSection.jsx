import { motion } from 'framer-motion'
import { works } from '../data/works'
import { generateArtworkTexture } from '../utils/texture'
import { useEffect, useState } from 'react'
import './WorksSection.css'

function useThumb(work) {
  const [src, setSrc] = useState(work.image ?? null)

  useEffect(() => {
    if (work.image) return
    const tex = generateArtworkTexture({
      palette: work.palette,
      mode: work.mode,
      seed: hashSeed(work.id),
    })
    if (tex) setSrc(tex.image.toDataURL('image/jpeg', 0.85))
  }, [work])

  return src
}

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  return h || 1
}

function WorkCard({ work, index }) {
  const thumb = useThumb(work)

  return (
    <motion.article
      className="work-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="work-card__frame">
        <img src={thumb} alt={work.title} loading="lazy" />
      </div>
      <div className="work-card__label">
        <h3>{work.title}</h3>
        <p>{[work.medium, work.year].filter(Boolean).join(' · ')}</p>
      </div>
    </motion.article>
  )
}

export default function WorksSection() {
  return (
    <section id="works" className="works">
      <div className="works__intro">
        <p className="eyebrow">Selected Works</p>
        <h2>The Collection</h2>
      </div>
      <div className="works__grid">
        {works.map((work, i) => (
          <WorkCard work={work} index={i} key={work.id} />
        ))}
      </div>
    </section>
  )
}

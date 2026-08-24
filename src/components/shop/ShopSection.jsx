import { motion } from 'framer-motion'
import { works } from '../../data/works'
import { useShop } from '../../context/ShopContext'
import './ShopSection.css'

function formatPrice(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

function ShopCard({ work, index }) {
  const { addItem } = useShop()

  return (
    <motion.article
      className="shop-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="shop-card__frame">
        <img src={work.image} alt={work.title} loading="lazy" />
        {work.sold && <span className="shop-card__sold">Sold</span>}
      </div>
      <div className="shop-card__label">
        <h3>{work.title}</h3>
        <p>{work.medium}</p>
        <div className="shop-card__row">
          <span className="shop-card__price">{formatPrice(work.price)}</span>
          <button
            type="button"
            className="shop-card__buy"
            disabled={work.sold}
            onClick={() => addItem(work)}
          >
            {work.sold ? 'Sold' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function ShopSection({ hideIntro = false }) {
  return (
    <section className="shop">
      {!hideIntro && (
        <div className="shop__intro">
          <p className="eyebrow">Shop</p>
          <h2>Own an Original</h2>
          <p className="shop__note">
            Placeholder prices — a demo checkout, no payment required. Click through to see the
            receipt print.
          </p>
        </div>
      )}
      <div className="shop__grid">
        {works.map((work, i) => (
          <ShopCard work={work} index={i} key={work.id} />
        ))}
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useShop } from '../../context/ShopContext'
import './Receipt.css'

function formatPrice(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

function formatDate(d) {
  return d.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Reveals the receipt with a CSS max-height transition — a fixed cap well
// above any real content height, rather than animating to an exact measured
// pixel value (which turned out not to reliably settle here). Toggled a
// beat after mount so the browser has a "from" state to transition out of.
function ReceiptPaper({ receipt }) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 30)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`receipt-paper ${revealed ? 'receipt-paper--revealed' : ''}`}>
      <div className="receipt-paper__inner">
        <p className="receipt-paper__store">YAEL MADJAR STUDIO</p>
        <p className="receipt-paper__sub">Art &amp; Architecture</p>
        <p className="receipt-paper__sub">yaelmadjar_art</p>
        <div className="receipt-paper__rule" />
        <p className="receipt-paper__meta">ORDER #{receipt.id}</p>
        <p className="receipt-paper__meta">{formatDate(receipt.date)}</p>
        <div className="receipt-paper__rule" />
        {receipt.items.map((item) => (
          <div className="receipt-paper__line" key={item.title}>
            <span>
              {item.qty > 1 ? `${item.qty}x ` : ''}
              {item.title.toUpperCase()}
            </span>
            <span>{formatPrice(item.price * item.qty)}</span>
          </div>
        ))}
        <div className="receipt-paper__rule" />
        <div className="receipt-paper__line">
          <span>SUBTOTAL</span>
          <span>{formatPrice(receipt.subtotal)}</span>
        </div>
        <div className="receipt-paper__line">
          <span>TAX</span>
          <span>{formatPrice(receipt.tax)}</span>
        </div>
        <div className="receipt-paper__line receipt-paper__total">
          <span>TOTAL</span>
          <span>{formatPrice(receipt.total)}</span>
        </div>
        <div className="receipt-paper__rule" />
        <p className="receipt-paper__thanks">THANK YOU FOR YOUR SUPPORT</p>
        <p className="receipt-paper__thanks receipt-paper__demo">
          * DEMO ORDER — NOT CHARGED *
        </p>
        <div className="receipt-paper__barcode" aria-hidden="true">
          {Array.from({ length: 34 }).map((_, i) => (
            <span key={i} style={{ width: (i * 37) % 3 === 0 ? 3 : 1.5 }} />
          ))}
        </div>
        <div className="receipt-paper__tear" />
      </div>
    </div>
  )
}

export default function Receipt() {
  const { receipt, closeReceipt } = useShop()

  return (
    <AnimatePresence>
      {receipt && (
        <motion.div
          className="receipt-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="receipt-rig">
            <div className="printer">
              <div className="printer__vent" />
              <div className="printer__slot">
                <span className="printer__led" />
              </div>
            </div>

            <div className="receipt-paper-clip">
              <ReceiptPaper receipt={receipt} />
            </div>
          </div>

          <button type="button" className="receipt-close" onClick={closeReceipt}>
            Close
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

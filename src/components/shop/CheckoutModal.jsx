import { AnimatePresence, motion } from 'framer-motion'
import { useShop } from '../../context/ShopContext'
import './CheckoutModal.css'

function formatPrice(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export default function CheckoutModal() {
  const { items, checkoutOpen, setCheckoutOpen, subtotal, completeOrder } = useShop()
  const tax = Math.round(subtotal * 0.0875 * 100) / 100
  const total = subtotal + tax

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          className="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCheckoutOpen(false)}
        >
          <motion.div
            className="checkout-modal"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="eyebrow">Checkout</p>
            <h3>Order Summary</h3>

            <ul className="checkout-modal__list">
              {items.map(({ work, qty }) => (
                <li key={work.id}>
                  <span>
                    {work.title} {qty > 1 ? `× ${qty}` : ''}
                  </span>
                  <span>{formatPrice(work.price * qty)}</span>
                </li>
              ))}
            </ul>

            <div className="checkout-modal__totals">
              <div>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div>
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="checkout-modal__grand">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <p className="checkout-modal__demo-note">
              This is a demo checkout — no payment method needed, nothing is charged. Complete
              the order below to see the receipt print.
            </p>

            <button type="button" className="checkout-modal__complete" onClick={completeOrder}>
              Complete Purchase (Demo)
            </button>
            <button
              type="button"
              className="checkout-modal__cancel"
              onClick={() => setCheckoutOpen(false)}
            >
              Cancel
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

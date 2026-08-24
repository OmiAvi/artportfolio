import { AnimatePresence, motion } from 'framer-motion'
import { useShop } from '../../context/ShopContext'
import './CartDrawer.css'

function formatPrice(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, removeItem, setQty, subtotal, beginCheckout } = useShop()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cart-drawer__header">
              <h3>Your Cart</h3>
              <button
                type="button"
                className="cart-drawer__close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                &times;
              </button>
            </div>

            {items.length === 0 ? (
              <p className="cart-drawer__empty">Nothing here yet.</p>
            ) : (
              <ul className="cart-drawer__list">
                {items.map(({ work, qty }) => (
                  <li key={work.id} className="cart-drawer__item">
                    <img src={work.image} alt={work.title} />
                    <div className="cart-drawer__item-body">
                      <p className="cart-drawer__item-title">{work.title}</p>
                      <p className="cart-drawer__item-price">{formatPrice(work.price)}</p>
                      <div className="cart-drawer__qty">
                        <button type="button" onClick={() => setQty(work.id, qty - 1)}>
                          &minus;
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => setQty(work.id, qty + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-drawer__remove"
                      onClick={() => removeItem(work.id)}
                      aria-label={`Remove ${work.title}`}
                    >
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="cart-drawer__footer">
                <div className="cart-drawer__subtotal">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <button type="button" className="cart-drawer__checkout" onClick={beginCheckout}>
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

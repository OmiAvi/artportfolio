import ShopSection from '../components/shop/ShopSection'
import './ShopPage.css'

export default function ShopPage() {
  return (
    <div className="shop-page">
      <div className="shop-page__header">
        <p className="eyebrow">Shop</p>
        <h1>Original Works</h1>
        <p className="shop-page__intro">
          A small selection of Yael's original paintings and drawings, available to collect.
          Placeholder prices — this is a demo storefront, no payment required to try the checkout.
        </p>
      </div>
      <ShopSection hideIntro />
    </div>
  )
}

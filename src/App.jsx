import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import Home from './pages/Home'
import ShopPage from './pages/ShopPage'
import CartDrawer from './components/shop/CartDrawer'
import CheckoutModal from './components/shop/CheckoutModal'
import Receipt from './components/shop/Receipt'
import { ShopProvider } from './context/ShopContext'

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <ScrollToHash />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopPage />} />
        </Routes>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <Receipt />
      </BrowserRouter>
    </ShopProvider>
  )
}

import { Outlet, createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ScrollToHash from '../components/ScrollToHash'
import CartDrawer from '../components/shop/CartDrawer'
import CheckoutModal from '../components/shop/CheckoutModal'
import Receipt from '../components/shop/Receipt'
import { ShopProvider } from '../context/ShopContext'
import appCss from '../index.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      {
        name: 'description',
        content: 'Yael Madjar — Art & Architecture. A gallery of built and imagined work.',
      },
      { title: 'Yael Madjar — Art & Architecture' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bevan&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,400&family=Poppins:wght@300;400;500;600&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <ShopProvider>
        <ScrollToHash />
        <Nav />
        <Outlet />
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <Receipt />
      </ShopProvider>
    </RootDocument>
  )
}

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

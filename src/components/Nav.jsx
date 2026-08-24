import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { useShop } from '../context/ShopContext'
import './Nav.css'

const LINKS = [
  { to: '/', hash: 'works', label: 'Works' },
  { to: '/', hash: 'architecture', label: 'Architecture' },
  { to: '/', hash: 'about', label: 'About' },
  { to: '/shop', label: 'Shop' },
  { to: '/', hash: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { count, setCartOpen } = useShop()
  const { pathname } = useLocation()
  const hasHero = pathname === '/'

  useEffect(() => {
    if (!hasHero) {
      setScrolled(true)
      return
    }
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [hasHero])

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <Link className="nav__mark" to="/" hash="top">
        YM
      </Link>
      <ul className="nav__links">
        {LINKS.map((l) => (
          <li key={l.hash ?? l.to}>
            <Link to={l.to} hash={l.hash}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <button type="button" className="nav__cart" onClick={() => setCartOpen(true)}>
            Cart{count > 0 ? ` (${count})` : ''}
          </button>
        </li>
      </ul>
    </nav>
  )
}

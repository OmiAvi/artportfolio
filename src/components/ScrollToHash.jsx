import { useEffect } from 'react'
import { useLocation } from '@tanstack/react-router'

// Scrolls to the section named by the URL hash whenever the route or hash
// changes — Nav's section links (e.g. to="/" hash="works") update the hash
// without a route change, so this listens for both.
export default function ScrollToHash() {
  const location = useLocation()
  const { pathname, hash } = location

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

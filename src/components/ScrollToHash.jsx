import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the section named by the URL hash whenever the route or hash
// changes — needed because React Router doesn't do this automatically, and
// Nav's section links (e.g. "/#works") need to work both when already on
// the home page and when navigating there from another route.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

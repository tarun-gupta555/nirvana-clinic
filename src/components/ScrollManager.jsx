import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Scrolls fresh pages to the top on every navigation, except when returning
// to "/" via the browser/back-button — Home.jsx restores its own scroll
// position in that case, so we leave it alone here.
export default function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const isReturningHome = location.pathname === '/' && navigationType === 'POP'
    if (!isReturningHome) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
  }, [location.pathname, navigationType])

  return null
}

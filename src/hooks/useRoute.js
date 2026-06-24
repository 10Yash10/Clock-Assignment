import { useEffect, useState } from 'react'

const ROUTES = ['/', '/alarms', '/alarms/edit', '/set', '/playing']

function getRoute() {
  const hash = window.location.hash.replace('#', '') || '/'
  return ROUTES.includes(hash) ? hash : '/'
}

export function useRoute() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = (path) => {
    window.location.hash = `#${path}`
  }

  return { route, navigate }
}

export function navigateTo(path) {
  window.location.hash = `#${path}`
}

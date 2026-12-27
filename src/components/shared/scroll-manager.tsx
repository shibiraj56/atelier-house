import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

type ScrollEntry = {
  key: string
  pathname: string
}

export function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef<ScrollEntry>({ key: location.key, pathname: location.pathname })
  const positions = useRef(new Map<string, number>())

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useEffect(() => {
    const rememberPosition = () => positions.current.set(location.pathname, window.scrollY)
    const rememberBeforeNavigation = () => rememberPosition()
    window.addEventListener('scroll', rememberPosition, { passive: true })
    window.addEventListener('click', rememberBeforeNavigation, true)
    return () => {
      window.removeEventListener('scroll', rememberPosition)
      window.removeEventListener('click', rememberBeforeNavigation, true)
    }
  }, [location.pathname])

  useLayoutEffect(() => {
    const previousEntry = previous.current
    let observer: ResizeObserver | undefined
    let fallbackTimer: number | undefined
    if (previousEntry.key !== location.key) {
      positions.current.set(
        previousEntry.pathname,
        positions.current.get(previousEntry.pathname) ?? window.scrollY,
      )

      const hashId = location.hash ? decodeURIComponent(location.hash.slice(1)) : ''
      const shouldPreserve = previousEntry.pathname === location.pathname && !location.hash
      const target = navigationType === 'POP' ? (positions.current.get(location.pathname) ?? 0) : 0

      if (!shouldPreserve || navigationType === 'POP') {
        const restore = () => {
          const hashTarget = hashId ? document.getElementById(hashId) : null
          if (hashTarget) {
            hashTarget.scrollIntoView()
            observer?.disconnect()
            return
          }
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight
          if (target > maxScroll && target > 0 && typeof ResizeObserver !== 'undefined') {
            return
          }
          window.scrollTo(0, target)
          observer?.disconnect()
        }
        if (target > 0 && typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(restore)
          observer.observe(document.documentElement)
        }
        window.requestAnimationFrame(restore)
        fallbackTimer = window.setTimeout(restore, 80)
      }
    }
    previous.current = { key: location.key, pathname: location.pathname }
    return () => {
      observer?.disconnect()
      if (fallbackTimer) window.clearTimeout(fallbackTimer)
    }
  }, [location.hash, location.key, location.pathname, navigationType])

  return null
}

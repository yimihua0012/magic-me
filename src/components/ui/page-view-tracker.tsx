'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackButtonClick } from '@/lib/analytics'
import { getAnalyticsIdentity } from '@/lib/analytics-identity'
import { isAdminDashboardPath } from '@/lib/analytics-paths'
import { localeFromPath } from '@/lib/auth-return'

const MIN_PAGE_DURATION_MS = 500
const MAX_PAGE_DURATION_MS = 4 * 60 * 60 * 1000

export default function PageViewTracker() {
  const pathname = usePathname()
  const lastTrackedRef = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname || isAdminDashboardPath(pathname)) {
      return
    }

    const searchParams = new URLSearchParams(window.location.search)
    const sourceParam = searchParams.get('source')
    const trackingKey = `${pathname}|${sourceParam || ''}`
    if (lastTrackedRef.current === trackingKey) {
      return
    }

    lastTrackedRef.current = trackingKey
    const identity = getAnalyticsIdentity()
    if (identity.internalVisitor) {
      return
    }

    const referrer = safeReferrer(window.location.origin, document.referrer)

    void trackButtonClick({
      buttonType: 'page_view',
      source: pathname,
      metadata: {
        locale: localeFromPath(pathname),
        visitorId: identity.visitorId,
        sessionId: identity.sessionId,
        referrerPath: referrer.path,
        referrerHost: referrer.host,
        source: sourceParam || undefined,
        utmSource: searchParams.get('utm_source') || undefined,
        utmMedium: searchParams.get('utm_medium') || undefined,
        utmCampaign: searchParams.get('utm_campaign') || undefined,
      },
    })
  }, [pathname])

  useEffect(() => {
    if (!pathname || isAdminDashboardPath(pathname)) {
      return
    }

    const identity = getAnalyticsIdentity()
    if (identity.internalVisitor) {
      return
    }

    let activeSince = document.visibilityState === 'visible' ? Date.now() : null
    let accumulatedMs = 0
    let sent = false

    const pause = () => {
      if (activeSince === null) return
      accumulatedMs += Date.now() - activeSince
      activeSince = null
    }

    const resume = () => {
      if (document.visibilityState === 'visible' && activeSince === null) {
        activeSince = Date.now()
      }
    }

    const flush = () => {
      pause()
      if (sent) return
      sent = true

      const durationMs = Math.min(MAX_PAGE_DURATION_MS, Math.max(0, Math.round(accumulatedMs)))
      if (durationMs < MIN_PAGE_DURATION_MS) return

      const sourceParam = new URLSearchParams(window.location.search).get('source')
      const referrer = safeReferrer(window.location.origin, document.referrer)
      void trackButtonClick({
        buttonType: 'page_duration',
        source: pathname,
        metadata: {
          durationMs,
          locale: localeFromPath(pathname),
          visitorId: identity.visitorId,
          sessionId: identity.sessionId,
          referrerPath: referrer.path,
          referrerHost: referrer.host,
          source: sourceParam || undefined,
        },
      })
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        pause()
      } else {
        resume()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('pagehide', flush)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [pathname])

  return null
}

function safeReferrer(currentOrigin: string, referrer: string) {
  if (!referrer) {
    return {}
  }

  try {
    const url = new URL(referrer)
    const current = new URL(currentOrigin)
    if (url.hostname === current.hostname) {
      return { path: url.pathname }
    }

    return { host: url.hostname }
  } catch {
    return {}
  }
}

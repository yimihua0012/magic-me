const VISITOR_STORAGE_KEY = 'mh_analytics_visitor_id'
const SESSION_STORAGE_KEY = 'mh_analytics_session_id'
const INTERNAL_VISITOR_KEY = 'mh_analytics_internal'

let fallbackVisitorId = ''
let fallbackSessionId = ''

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `mh_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`
}

function readStorage(storage: Storage | null, key: string) {
  try {
    return storage?.getItem(key) || ''
  } catch {
    return ''
  }
}

function writeStorage(storage: Storage | null, key: string, value: string) {
  try {
    storage?.setItem(key, value)
  } catch {
    // Storage can be unavailable in strict privacy modes.
  }
}

function ensureStoredId(storage: Storage | null, key: string, fallback: string) {
  const existing = readStorage(storage, key)
  if (existing) return existing

  const next = fallback || createId()
  writeStorage(storage, key, next)
  return next
}

export function markInternalAnalyticsVisitor() {
  if (typeof window === 'undefined') return
  writeStorage(window.localStorage, INTERNAL_VISITOR_KEY, '1')
}

export function getAnalyticsIdentity() {
  if (typeof window === 'undefined') {
    return {
      visitorId: undefined,
      sessionId: undefined,
      internalVisitor: false,
    }
  }

  fallbackVisitorId ||= createId()
  fallbackSessionId ||= createId()

  return {
    visitorId: ensureStoredId(window.localStorage, VISITOR_STORAGE_KEY, fallbackVisitorId),
    sessionId: ensureStoredId(window.sessionStorage, SESSION_STORAGE_KEY, fallbackSessionId),
    internalVisitor: readStorage(window.localStorage, INTERNAL_VISITOR_KEY) === '1',
  }
}

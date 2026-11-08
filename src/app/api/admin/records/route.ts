import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@backend/config/supabase'
import { isAdminEmail } from '@/lib/admin'
import { isAdminDashboardPath } from '@/lib/analytics-paths'
import { getCurrentUser } from '@/lib/auth/server'
import { isLocale, type Locale } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

const recordTypes = ['generation-logs', 'payment-audit', 'conversion-events', 'page-view-stats', 'payment-button-stats', 'traffic-analytics'] as const
type AdminRecordType = (typeof recordTypes)[number]

type TableColumn = {
  key: string
  label: string
}

type AdminRecordResponse = {
  type: AdminRecordType
  title: string
  subtitle: string
  columns: TableColumn[]
  rows: Record<string, string | number | boolean | null>[]
  notes?: string[]
  pagination?: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

type ProfileRow = {
  id: string
  email: string | null
}

type GenerationRow = {
  id: string
  user_id: string
  status: string
  plan_type: string
  style_count: number | null
  credits_used: number | null
  progress: number | null
  current_step: string | null
  created_at: string
  started_at: string | null
  completed_at: string | null
  updated_at: string | null
  error_message: string | null
}

type CreditPackageRow = {
  id: string
  user_id: string
  plan_type: string
  total_credits: number
  remaining_credits: number
  purchased_at: string
  activated_at: string | null
  expires_at: string | null
  validity_days: number
  stripe_payment_id: string | null
  lemon_order_id: string | null
  paypal_order_id: string | null
  amount_paid: number | string | null
  currency: string | null
  status: string
  created_at: string
}

type ButtonClickLogRow = {
  id: string
  clicked_at: string
  button_type: string
  source: string
  user_id: string | null
  metadata: Record<string, unknown> | null
}

type TrafficBucket = {
  views: number
  visitorKeys: Set<string>
  sessionIds: Set<string>
  sessionViews: number
  durationSamples: number
  totalDurationMs: number
  sessionDurations: Map<string, number>
  unidentifiedVisitorViews: number
  unidentifiedSessionViews: number
}

type TrafficBreakdownRow = {
  visitors: number
  pageViews: number
  sessions: number
  averageDepth: number
  durationSamples: number
  totalDurationMs: number
  averagePageDurationMs: number
  averageSessionDurationMs: number
  sessionsWithDuration: number
  unidentifiedVisitorViews: number
  historicalSessionlessViews: number
}

type TrafficDateRow = TrafficBreakdownRow & {
  date: string
  newUsers: number
  topLanguage: string
  topSource: string
}

type TrafficLanguageRow = TrafficBreakdownRow & {
  language: string
}

type TrafficSourceRow = TrafficBreakdownRow & {
  source: string
}

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    if (!isAdminEmail(user.email)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const url = new URL(request.url)
    const requestedType = url.searchParams.get('type')
    const type = recordTypes.includes(requestedType as AdminRecordType)
      ? requestedType as AdminRecordType
      : null

    if (!type) {
      return NextResponse.json({ error: 'Invalid record type' }, { status: 400 })
    }

    const limit = safeLimit(url.searchParams.get('limit'))
    const page = safePage(url.searchParams.get('page'))
    const pageSize = safePageSize(url.searchParams.get('pageSize') || url.searchParams.get('limit'))
    const query = (url.searchParams.get('query') || '').trim()

    if (type === 'generation-logs') {
      return NextResponse.json(await generationRecords(page, pageSize, query || '', limit))
    }

    if (type === 'payment-audit') {
      return NextResponse.json(await paymentRecords(page, pageSize, query || '', limit))
    }

    if (type === 'page-view-stats') {
      return NextResponse.json(await pageViewStats(page, pageSize, query || ''))
    }

    if (type === 'payment-button-stats') {
      return NextResponse.json(await paymentButtonStats(page, pageSize, query || ''))
    }

    if (type === 'traffic-analytics') {
      return NextResponse.json(await trafficAnalytics(url))
    }

    return NextResponse.json(await conversionEventRecords(page, pageSize, query || '', limit))
  } catch (error) {
    console.error('[Admin Records] Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function trafficAnalytics(url: URL) {
  const range = trafficRange(url)
  const [pageViewResult, durationResult, newUsers] = await Promise.all([
    loadTrafficEventsForRange('page_view', range.fromIso, range.toIso),
    loadTrafficEventsForRange('page_duration', range.fromIso, range.toIso),
    loadNewUsersForRange(range.fromIso, range.toIso),
  ])
  const newUsersByDate = new Map<string, number>()
  for (const user of newUsers) {
    const date = trafficDateKey(user.created_at)
    newUsersByDate.set(date, (newUsersByDate.get(date) || 0) + 1)
  }
  const profiles = await profilesByUserId(
    [...pageViewResult.rows, ...durationResult.rows]
      .map((row) => row.user_id)
      .filter((userId): userId is string => Boolean(userId))
  )
  const rowIsPublic = (row: ButtonClickLogRow) => {
    if (isInternalTrafficRecord(row)) return false
    if (!row.user_id) return true
    return !isAdminEmail(profiles.get(row.user_id))
  }
  const rows = pageViewResult.rows.filter(rowIsPublic)
  const durationRows = durationResult.rows.filter(rowIsPublic)

  const overall = createTrafficBucket()
  const byDate = new Map<string, TrafficBucket>()
  const byLanguage = new Map<string, TrafficBucket>()
  const bySource = new Map<string, TrafficBucket>()
  const byDateLanguage = new Map<string, TrafficBucket>()
  const dateLanguageViews = new Map<string, Map<string, number>>()
  const dateSourceViews = new Map<string, Map<string, number>>()

  for (const row of rows) {
    const metadata = row.metadata || {}
    const date = trafficDateKey(row.clicked_at)
    const language = trafficLanguage(metadata, row.source)
    const source = trafficSource(metadata)
    const visitorKey = trafficVisitorKey(row, metadata)
    const sessionId = metadataString(metadata, 'sessionId')

    addTrafficView(overall, visitorKey, sessionId)
    addTrafficView(byDateBucket(byDate, date), visitorKey, sessionId)
    addTrafficView(byDateBucket(byLanguage, language), visitorKey, sessionId)
    addTrafficView(byDateBucket(bySource, source), visitorKey, sessionId)
    addTrafficView(byDateBucket(byDateLanguage, `${date}|${language}`), visitorKey, sessionId)
    incrementTrafficMap(dateLanguageViews, date, language)
    incrementTrafficMap(dateSourceViews, date, source)
  }

  for (const row of durationRows) {
    const metadata = row.metadata || {}
    const date = trafficDateKey(row.clicked_at)
    const language = trafficLanguage(metadata, row.source)
    const source = trafficSource(metadata)
    const sessionId = metadataString(metadata, 'sessionId')
    const durationMs = trafficDurationMs(metadata)

    addTrafficDuration(overall, sessionId, durationMs)
    addTrafficDuration(byDateBucket(byDate, date), sessionId, durationMs)
    addTrafficDuration(byDateBucket(byLanguage, language), sessionId, durationMs)
    addTrafficDuration(byDateBucket(bySource, source), sessionId, durationMs)
    addTrafficDuration(byDateBucket(byDateLanguage, `${date}|${language}`), sessionId, durationMs)
  }

  const dates = trafficDateKeys(range.from, range.to)
  const daily = dates.map((date) => ({
    date,
    newUsers: newUsersByDate.get(date) || 0,
    ...trafficBreakdown(byDate.get(date)),
    topLanguage: topTrafficValue(dateLanguageViews.get(date)),
    topSource: topTrafficValue(dateSourceViews.get(date)),
  }))
  const dailyByLanguage = dates.flatMap((date) => (
    Array.from(byLanguage.keys()).map((language) => ({
      date,
      language,
      ...trafficBreakdown(byDateLanguage.get(`${date}|${language}`)),
    })).filter((row) => row.pageViews > 0)
  ))
  const allTrafficRows = [...rows, ...durationRows]
  const languages = [...new Set(allTrafficRows.map((row) => trafficLanguage(row.metadata || {}, row.source)))]
    .map((language) => ({ language, ...trafficBreakdown(byLanguage.get(language)) }))
    .sort((left, right) => right.pageViews - left.pageViews || left.language.localeCompare(right.language))
  const sources = [...new Set(allTrafficRows.map((row) => trafficSource(row.metadata || {})))]
    .map((source) => ({ source, ...trafficBreakdown(bySource.get(source)) }))
    .sort((left, right) => right.pageViews - left.pageViews || left.source.localeCompare(right.source))

  return {
    type: 'traffic-analytics' as const,
    title: 'Traffic Analytics',
    subtitle: 'Review unique visitors, page views, session depth, language, and acquisition source for a selected date range.',
    range: {
      from: range.from,
      to: range.to,
      days: dates.length,
    },
    summary: {
      ...trafficBreakdown(overall),
      newUsers: newUsers.length,
    },
    daily,
    dailyByLanguage,
    languages,
    sources,
    notes: [
      'Admin users and browsers marked as internal are excluded from this report.',
      'Unique visitors use the local visitor ID captured from this release onward. Historical anonymous events without a visitor ID are counted only as page views and flagged as unidentified.',
      'Average depth is page views with a session ID divided by known sessions. Historical events without a session ID are excluded from the depth calculation.',
      'Duration measures foreground active time only. Historical page views without duration events are excluded from page and session duration averages.',
      'New users are profiles created in the selected date range and exclude the configured admin account.',
      ...(pageViewResult.truncated || durationResult.truncated ? [`The report reached the ${MAX_TRAFFIC_ROWS} row safety limit; narrow the date range for complete results.`] : []),
    ],
  }
}

const TRAFFIC_PAGE_SIZE = 1000
const MAX_TRAFFIC_ROWS = 50_000

async function loadNewUsersForRange(fromIso: string, toIso: string) {
  const users: { id: string; email: string | null; created_at: string }[] = []

  for (let from = 0; from < MAX_TRAFFIC_ROWS; from += TRAFFIC_PAGE_SIZE) {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('id,email,created_at')
      .gte('created_at', fromIso)
      .lt('created_at', toIso)
      .order('created_at', { ascending: true })
      .range(from, from + TRAFFIC_PAGE_SIZE - 1)

    if (error) throw error

    const batch = (data || []) as { id: string; email: string | null; created_at: string }[]
    users.push(...batch.filter((user) => !isAdminEmail(user.email)))
    if (batch.length < TRAFFIC_PAGE_SIZE) break
  }

  return users
}

async function loadTrafficEventsForRange(eventType: 'page_view' | 'page_duration', fromIso: string, toIso: string) {
  const rows: ButtonClickLogRow[] = []

  for (let from = 0; from < MAX_TRAFFIC_ROWS; from += TRAFFIC_PAGE_SIZE) {
    const { data, error } = await supabaseAdmin
      .from('button_click_logs')
      .select('id,clicked_at,button_type,source,user_id,metadata')
      .eq('button_type', eventType)
      .gte('clicked_at', fromIso)
      .lt('clicked_at', toIso)
      .order('clicked_at', { ascending: true })
      .range(from, from + TRAFFIC_PAGE_SIZE - 1)

    if (error) throw error

    const batch = (data || []) as ButtonClickLogRow[]
    rows.push(...batch)
    if (batch.length < TRAFFIC_PAGE_SIZE) {
      return { rows, truncated: false }
    }
  }

  return { rows, truncated: true }
}

function trafficRange(url: URL) {
  const today = trafficDateKey(new Date())
  const defaultFrom = trafficShiftDate(today, -29)
  const from = url.searchParams.get('from') || defaultFrom
  const to = url.searchParams.get('to') || today

  if (!isTrafficDateKey(from) || !isTrafficDateKey(to)) {
    throw new Error('Invalid traffic date range.')
  }

  const fromDate = new Date(`${from}T00:00:00+08:00`)
  const toDate = new Date(`${to}T00:00:00+08:00`)
  const toExclusive = new Date(toDate.getTime() + 24 * 60 * 60 * 1000)
  if (fromDate > toDate) {
    throw new Error('Traffic start date must not be after the end date.')
  }

  const days = Math.round((toExclusive.getTime() - fromDate.getTime()) / (24 * 60 * 60 * 1000))
  if (days > 366) {
    throw new Error('Traffic date range cannot exceed 366 days.')
  }

  return {
    from,
    to,
    fromIso: fromDate.toISOString(),
    toIso: toExclusive.toISOString(),
  }
}

function isTrafficDateKey(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00+08:00`)
  return !Number.isNaN(date.getTime()) && trafficDateKey(date) === value
}

function trafficDateKey(value: string | Date) {
  const date = typeof value === 'string' ? new Date(value) : value
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function trafficShiftDate(value: string, days: number) {
  return trafficDateKey(new Date(new Date(`${value}T00:00:00+08:00`).getTime() + days * 24 * 60 * 60 * 1000))
}

function trafficDateKeys(from: string, to: string) {
  const dates: string[] = []
  let current = from
  while (current <= to) {
    dates.push(current)
    current = trafficShiftDate(current, 1)
  }
  return dates
}

function createTrafficBucket(): TrafficBucket {
  return {
    views: 0,
    visitorKeys: new Set<string>(),
    sessionIds: new Set<string>(),
    sessionViews: 0,
    durationSamples: 0,
    totalDurationMs: 0,
    sessionDurations: new Map<string, number>(),
    unidentifiedVisitorViews: 0,
    unidentifiedSessionViews: 0,
  }
}

function addTrafficView(bucket: TrafficBucket, visitorKey: string | null, sessionId: string) {
  bucket.views += 1
  if (visitorKey) {
    bucket.visitorKeys.add(visitorKey)
  } else {
    bucket.unidentifiedVisitorViews += 1
  }

  if (sessionId) {
    bucket.sessionIds.add(sessionId)
    bucket.sessionViews += 1
  } else {
    bucket.unidentifiedSessionViews += 1
  }
}

function addTrafficDuration(bucket: TrafficBucket, sessionId: string, durationMs: number) {
  bucket.durationSamples += 1
  bucket.totalDurationMs += durationMs
  if (sessionId) {
    bucket.sessionDurations.set(sessionId, (bucket.sessionDurations.get(sessionId) || 0) + durationMs)
  }
}

function byDateBucket(map: Map<string, TrafficBucket>, key: string) {
  const current = map.get(key)
  if (current) return current
  const created = createTrafficBucket()
  map.set(key, created)
  return created
}

function trafficBreakdown(bucket?: TrafficBucket): TrafficBreakdownRow {
  const value = bucket || createTrafficBucket()
  const totalSessionDurationMs = [...value.sessionDurations.values()].reduce((total, duration) => total + duration, 0)
  return {
    visitors: value.visitorKeys.size,
    pageViews: value.views,
    sessions: value.sessionIds.size,
    averageDepth: value.sessionIds.size > 0
      ? Number((value.sessionViews / value.sessionIds.size).toFixed(2))
      : 0,
    durationSamples: value.durationSamples,
    totalDurationMs: value.totalDurationMs,
    averagePageDurationMs: value.durationSamples > 0
      ? Math.round(value.totalDurationMs / value.durationSamples)
      : 0,
    averageSessionDurationMs: value.sessionDurations.size > 0
      ? Math.round(totalSessionDurationMs / value.sessionDurations.size)
      : 0,
    sessionsWithDuration: value.sessionDurations.size,
    unidentifiedVisitorViews: value.unidentifiedVisitorViews,
    historicalSessionlessViews: value.unidentifiedSessionViews,
  }
}

function trafficDurationMs(metadata: Record<string, unknown>) {
  const durationMs = Number(metadata.durationMs)
  if (!Number.isFinite(durationMs) || durationMs < 0) return 0
  return Math.min(4 * 60 * 60 * 1000, Math.round(durationMs))
}

function trafficVisitorKey(row: ButtonClickLogRow, metadata: Record<string, unknown>) {
  const visitorId = metadataString(metadata, 'visitorId')
  if (visitorId) return `visitor:${visitorId}`
  return row.user_id ? `user:${row.user_id}` : null
}

function trafficLanguage(metadata: Record<string, unknown>, path: string): Locale {
  const stored = metadataString(metadata, 'locale')
  if (isLocale(stored)) return stored
  const first = path.split('/').filter(Boolean)[0] || ''
  return isLocale(first) ? first : 'en'
}

function trafficSource(metadata: Record<string, unknown>) {
  const utmSource = metadataString(metadata, 'utmSource')
  if (utmSource) return `UTM: ${utmSource}`
  const source = metadataString(metadata, 'source')
  if (source) return `Source: ${source}`
  const referrerHost = metadataString(metadata, 'referrerHost')
  if (referrerHost) return `External: ${referrerHost}`
  const referrerPath = metadataString(metadata, 'referrerPath')
  if (referrerPath) return `Internal: ${referrerPath}`
  return 'Direct / unknown'
}

function isInternalTrafficRecord(row: ButtonClickLogRow) {
  const metadata = row.metadata || {}
  if (metadata.internalVisitor === true) return true
  return [row.source, metadata.currentPath, metadata.referrerPath]
    .some((value) => typeof value === 'string' && isAdminDashboardPath(value))
}

function incrementTrafficMap(map: Map<string, Map<string, number>>, outer: string, inner: string) {
  const current = map.get(outer) || new Map<string, number>()
  current.set(inner, (current.get(inner) || 0) + 1)
  map.set(outer, current)
}

function topTrafficValue(values?: Map<string, number>) {
  if (!values || values.size === 0) return '-'
  return [...values.entries()].sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))[0][0]
}

async function generationRecords(page: number, pageSize: number, query: string, fallbackLimit: number): Promise<AdminRecordResponse> {
  const { from, to } = pageRange(page, pageSize || fallbackLimit)
  let recordsQuery = supabaseAdmin
    .from('generations')
    .select('id,user_id,status,plan_type,style_count,credits_used,progress,current_step,created_at,started_at,completed_at,updated_at,error_message', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (query) {
    if (isUuid(query)) {
      recordsQuery = recordsQuery.or(`id.eq.${query},user_id.eq.${query}`)
    } else if (['pending', 'processing', 'completed', 'failed'].includes(query)) {
      recordsQuery = recordsQuery.eq('status', query)
    } else {
      recordsQuery = recordsQuery.ilike('current_step', `%${escapeLike(query)}%`)
    }
  }

  const { data, error, count } = await recordsQuery

  if (error) {
    throw error
  }

  const records = (data || []) as GenerationRow[]
  const profiles = await profilesByUserId(records.map((record) => record.user_id))

  return {
    type: 'generation-logs',
    title: 'Generation Records',
    subtitle: 'Review generation jobs, status, duration, errors, and credit usage.',
    columns: [
      { key: 'createdAt', label: 'Created' },
      { key: 'user', label: 'User' },
      { key: 'generationId', label: 'Generation ID' },
      { key: 'status', label: 'Status' },
      { key: 'plan', label: 'Plan' },
      { key: 'styleCount', label: 'Styles' },
      { key: 'creditsUsed', label: 'Credits' },
      { key: 'progress', label: 'Progress' },
      { key: 'duration', label: 'Duration' },
      { key: 'step', label: 'Step' },
      { key: 'error', label: 'Error' },
    ],
    rows: records.map((record) => ({
      createdAt: formatDateTime(record.created_at),
      user: userLabel(record.user_id, profiles),
      generationId: record.id,
      status: record.status,
      plan: record.plan_type,
      styleCount: record.style_count ?? 0,
      creditsUsed: record.credits_used ?? 0,
      progress: `${record.progress ?? 0}%`,
      duration: formatDuration(record.started_at || record.created_at, record.completed_at || record.updated_at),
      step: record.current_step || '-',
      error: record.error_message || null,
    })),
    notes: [
      'Source: generations table. Use this to investigate job state, duration, and failures.',
    ],
    pagination: makePagination(page, pageSize, count || 0),
  }
}

async function paymentRecords(page: number, pageSize: number, query: string, fallbackLimit: number): Promise<AdminRecordResponse> {
  const { from, to } = pageRange(page, pageSize || fallbackLimit)
  let packageQuery = supabaseAdmin
    .from('credit_packages')
    .select('id,user_id,plan_type,total_credits,remaining_credits,purchased_at,activated_at,expires_at,validity_days,stripe_payment_id,lemon_order_id,paypal_order_id,amount_paid,currency,status,created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (query) {
    if (isUuid(query)) {
      packageQuery = packageQuery.or(`id.eq.${query},user_id.eq.${query},stripe_payment_id.eq.${query},paypal_order_id.eq.${query},lemon_order_id.eq.${query}`)
    } else {
      const profileIds = await userIdsByEmail(query)
      if (profileIds.length > 0) {
        packageQuery = packageQuery.in('user_id', profileIds)
      } else {
        packageQuery = packageQuery.or(`stripe_payment_id.eq.${query},paypal_order_id.eq.${query},lemon_order_id.eq.${query}`)
      }
    }
  }

  const { data, error, count } = await packageQuery

  if (error) {
    throw error
  }

  const records = (data || []) as CreditPackageRow[]
  const profiles = await profilesByUserId(records.map((record) => record.user_id))

  return {
    type: 'payment-audit',
    title: 'Payment Credit Audit',
    subtitle: 'Review purchases, credit packages, balances, expiration, and payment source.',
    columns: [
      { key: 'purchasedAt', label: 'Purchased' },
      { key: 'user', label: 'User' },
      { key: 'packageId', label: 'Package ID' },
      { key: 'provider', label: 'Provider' },
      { key: 'plan', label: 'Plan' },
      { key: 'amount', label: 'Amount' },
      { key: 'status', label: 'Status' },
      { key: 'credits', label: 'Credits' },
      { key: 'validityDays', label: 'Validity' },
      { key: 'activatedAt', label: 'Activated' },
      { key: 'expiresAt', label: 'Expires' },
      { key: 'paymentId', label: 'Payment ID' },
    ],
    rows: records.map((record) => {
      const provider = paymentProvider(record)
      return {
        purchasedAt: formatDateTime(record.purchased_at || record.created_at),
        user: userLabel(record.user_id, profiles),
        userId: record.user_id,
        packageId: record.id,
        id: record.id,
        provider: provider.name,
        plan: record.plan_type,
        plan_type: record.plan_type,
        amount: formatMoney(record.amount_paid, record.currency),
        amount_paid: record.amount_paid ?? '',
        currency: record.currency || 'USD',
        status: record.status,
        total_credits: record.total_credits,
        remaining_credits: record.remaining_credits,
        credits: `${record.remaining_credits}/${record.total_credits}`,
        validityDays: record.validity_days ?? 0,
        validity_days: record.validity_days ?? 0,
        activated_at: record.activated_at || '',
        activatedAt: formatDateTime(record.activated_at),
        expires_at: record.expires_at || '',
        expiresAt: formatDateTime(record.expires_at),
        paymentId: provider.id,
      }
    }),
    notes: [
      'Source: credit_packages table. Use this to audit purchases, package state, balances, and validity.',
    ],
    pagination: makePagination(page, pageSize, count || 0),
  }
}

async function conversionEventRecords(page: number, pageSize: number, query: string, fallbackLimit: number): Promise<AdminRecordResponse> {
  const { from, to } = pageRange(page, pageSize || fallbackLimit)
  let eventsQuery = supabaseAdmin
    .from('button_click_logs')
    .select('id,clicked_at,button_type,source,user_id,metadata', { count: 'exact' })
    .order('clicked_at', { ascending: false })
    .range(from, to)

  if (query) {
    if (isUuid(query)) {
      eventsQuery = eventsQuery.or(`id.eq.${query},user_id.eq.${query}`)
    } else {
      eventsQuery = eventsQuery.or(`button_type.ilike.%${escapeLike(query)}%,source.ilike.%${escapeLike(query)}%`)
    }
  }

  const { data, error, count } = await eventsQuery

  if (error) {
    throw error
  }

  const records = (data || []) as ButtonClickLogRow[]
  const profiles = await profilesByUserId(records.map((record) => record.user_id).filter(Boolean) as string[])

  return {
    type: 'conversion-events',
    title: 'Conversion Event Records',
    subtitle: 'Review page views, CTA clicks, checkout intent, and related events.',
    columns: [
      { key: 'clickedAt', label: 'Time' },
      { key: 'event', label: 'Event' },
      { key: 'source', label: 'Source' },
      { key: 'user', label: 'User' },
      { key: 'metadata', label: 'Metadata' },
      { key: 'eventId', label: 'Event ID' },
    ],
    rows: records.map((record) => ({
      clickedAt: formatDateTime(record.clicked_at),
      event: record.button_type,
      source: record.source,
      user: record.user_id ? userLabel(record.user_id, profiles) : 'anonymous',
      metadata: metadataSummary(record.metadata),
      eventId: record.id,
    })),
    notes: [
      'Source: button_click_logs table. Page views, CTA clicks, and checkout intent are written here.',
    ],
    pagination: makePagination(page, pageSize, count || 0),
  }
}

async function paymentButtonStats(page: number, pageSize: number, query: string): Promise<AdminRecordResponse> {
  const paymentEventTypes = ['checkout_prepare', 'paypal_basic', 'paypal_pro', 'paypal_premium', 'paypal_payment_success']
  let paymentQuery = supabaseAdmin
    .from('button_click_logs')
    .select('id,clicked_at,button_type,source,user_id,metadata', { count: 'exact' })
    .in('button_type', paymentEventTypes)
    .order('clicked_at', { ascending: false })
    .range(0, 4999)

  if (query) {
    paymentQuery = paymentQuery.or(`button_type.ilike.%${escapeLike(query)}%,source.ilike.%${escapeLike(query)}%`)
  }

  const { data, error, count } = await paymentQuery
  if (error) throw error

  const grouped = new Map<string, {
    date: string
    plan: string
    source: string
    checkoutPrepares: number
    paymentButtonClicks: number
    successfulPayments: number
    signedInUsers: Set<string>
    lastEventAt: string
  }>()

  for (const record of (data || []) as ButtonClickLogRow[]) {
    const date = reportDate(record.clicked_at)
    const plan = metadataString(record.metadata, 'plan') || planFromEvent(record.button_type) || '-'
    const key = `${date}|${plan}|${record.source}`
    const current = grouped.get(key) || {
      date,
      plan,
      source: record.source,
      checkoutPrepares: 0,
      paymentButtonClicks: 0,
      successfulPayments: 0,
      signedInUsers: new Set<string>(),
      lastEventAt: record.clicked_at,
    }

    if (record.button_type === 'checkout_prepare') current.checkoutPrepares += 1
    if (record.button_type.startsWith('paypal_') && record.button_type !== 'paypal_payment_success') current.paymentButtonClicks += 1
    if (record.button_type === 'paypal_payment_success') current.successfulPayments += 1
    if (record.user_id) current.signedInUsers.add(record.user_id)
    if (new Date(record.clicked_at).getTime() > new Date(current.lastEventAt).getTime()) current.lastEventAt = record.clicked_at
    grouped.set(key, current)
  }

  const allRows = Array.from(grouped.values())
    .sort((a, b) => b.date.localeCompare(a.date) || b.successfulPayments - a.successfulPayments || b.paymentButtonClicks - a.paymentButtonClicks || b.checkoutPrepares - a.checkoutPrepares)
    .map((item) => ({
      date: item.date,
      plan: item.plan,
      source: item.source,
      checkoutPrepares: item.checkoutPrepares,
      paymentButtonClicks: item.paymentButtonClicks,
      successfulPayments: item.successfulPayments,
      signedInUsers: item.signedInUsers.size,
      checkoutToPaymentClickRate: item.checkoutPrepares ? `${((item.paymentButtonClicks / item.checkoutPrepares) * 100).toFixed(1)}%` : '-',
      paymentClickToSuccessRate: item.paymentButtonClicks ? `${((item.successfulPayments / item.paymentButtonClicks) * 100).toFixed(1)}%` : '-',
      lastEventAt: formatDateTime(item.lastEventAt),
    }))

  const { from, to } = pageRange(page, pageSize)
  return {
    type: 'payment-button-stats',
    title: 'Payment Button Stats',
    subtitle: 'Compare checkout intent, PayPal button clicks, successful payments, plans, sources, and signed-in users.',
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'plan', label: 'Plan' },
      { key: 'source', label: 'Source' },
      { key: 'checkoutPrepares', label: 'Checkout Prepares' },
      { key: 'paymentButtonClicks', label: 'Payment Button Clicks' },
      { key: 'successfulPayments', label: 'Successful Payments' },
      { key: 'signedInUsers', label: 'Signed-in Users' },
      { key: 'checkoutToPaymentClickRate', label: 'Prepare to Click' },
      { key: 'paymentClickToSuccessRate', label: 'Click to Success' },
      { key: 'lastEventAt', label: 'Last Event' },
    ],
    rows: allRows.slice(from, to + 1),
    notes: [
      `Source: button_click_logs for ${paymentEventTypes.join(', ')}. Aggregated from ${data?.length || 0} matching records${count && count > (data?.length || 0) ? ` out of ${count}` : ''}.`,
      'Successful payments are recorded after the PayPal capture API returns successfully; they are not the same as button clicks.',
    ],
    pagination: makePagination(page, pageSize, allRows.length),
  }
}

function planFromEvent(buttonType: string) {
  const match = buttonType.match(/^paypal_(basic|pro|premium)$/)
  return match?.[1] || ''
}
async function pageViewStats(page: number, pageSize: number, query: string): Promise<AdminRecordResponse> {
  let pageViewQuery = supabaseAdmin
    .from('button_click_logs')
    .select('id,clicked_at,button_type,source,user_id,metadata', { count: 'exact' })
    .eq('button_type', 'page_view')
    .order('clicked_at', { ascending: false })
    .range(0, 4999)

  if (query) {
    pageViewQuery = pageViewQuery.ilike('source', `%${escapeLike(query)}%`)
  }

  const { data, error, count } = await pageViewQuery

  if (error) {
    throw error
  }

  const records = (data || []) as ButtonClickLogRow[]
  const grouped = new Map<string, {
    date: string
    source: string
    views: number
    signedInUsers: Set<string>
    signedInViews: number
    anonymousViews: number
    firstViewedAt: string
    lastViewedAt: string
    locales: Set<string>
    referrers: Map<string, number>
    sourceParams: Map<string, number>
  }>()

  for (const record of records) {
    const date = reportDate(record.clicked_at)
    const source = record.source || '/'
    const key = `${date}|${source}`
    const current = grouped.get(key) || {
      date,
      source,
      views: 0,
      signedInUsers: new Set<string>(),
      signedInViews: 0,
      anonymousViews: 0,
      firstViewedAt: record.clicked_at,
      lastViewedAt: record.clicked_at,
      locales: new Set<string>(),
      referrers: new Map<string, number>(),
      sourceParams: new Map<string, number>(),
    }

    current.views += 1

    if (record.user_id) {
      current.signedInUsers.add(record.user_id)
      current.signedInViews += 1
    } else {
      current.anonymousViews += 1
    }

    if (new Date(record.clicked_at).getTime() > new Date(current.lastViewedAt).getTime()) {
      current.lastViewedAt = record.clicked_at
    }
    if (new Date(record.clicked_at).getTime() < new Date(current.firstViewedAt).getTime()) {
      current.firstViewedAt = record.clicked_at
    }

    const locale = metadataString(record.metadata, 'locale')
    const referrerPath = metadataString(record.metadata, 'referrerPath')
    const sourceParam = metadataString(record.metadata, 'source')
    if (locale) current.locales.add(locale)
    if (referrerPath) incrementMap(current.referrers, referrerPath)
    if (sourceParam) incrementMap(current.sourceParams, sourceParam)

    grouped.set(key, current)
  }

  const allRows = Array.from(grouped.values())
    .sort((a, b) => b.date.localeCompare(a.date) || b.views - a.views || new Date(b.lastViewedAt).getTime() - new Date(a.lastViewedAt).getTime())
    .map((item) => ({
      date: item.date,
      source: item.source,
      views: item.views,
      signedInUsers: item.signedInUsers.size,
      signedInViews: item.signedInViews,
      anonymousViews: item.anonymousViews,
      locales: Array.from(item.locales).sort().join(', ') || '-',
      topReferrers: topMapEntries(item.referrers),
      sourceParams: topMapEntries(item.sourceParams),
      firstViewedAt: formatDateTime(item.firstViewedAt),
      lastViewedAt: formatDateTime(item.lastViewedAt),
    }))

  const { from, to } = pageRange(page, pageSize)

  return {
    type: 'page-view-stats',
    title: 'Page View Stats',
    subtitle: 'Review aggregated page opens by path, signed-in users, anonymous traffic, locale, referrer, and campaign source.',
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'source', label: 'Page' },
      { key: 'views', label: 'Views' },
      { key: 'signedInUsers', label: 'Signed-in Users' },
      { key: 'signedInViews', label: 'Signed-in Views' },
      { key: 'anonymousViews', label: 'Anonymous Views' },
      { key: 'locales', label: 'Locales' },
      { key: 'topReferrers', label: 'Top Referrers' },
      { key: 'sourceParams', label: 'Source Params' },
      { key: 'firstViewedAt', label: 'First Seen' },
      { key: 'lastViewedAt', label: 'Last Seen' },
    ],
    rows: allRows.slice(from, to + 1),
    notes: [
      `Source: button_click_logs where button_type = page_view. Aggregated from the latest ${records.length} matching records${count && count > records.length ? ` out of ${count}` : ''}.`,
      'Views are event counts, not unique visitors. Refreshes and repeat visits can create multiple records.',
    ],
    pagination: makePagination(page, pageSize, allRows.length),
  }
}
async function profilesByUserId(userIds: string[]) {
  const ids = [...new Set(userIds.filter(Boolean))]
  const profiles = new Map<string, string>()

  if (ids.length === 0) {
    return profiles
  }

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('id,email')
    .in('id', ids)

  if (error) {
    console.error('[Admin Records] Failed to fetch profiles:', error)
    return profiles
  }

  for (const profile of (data || []) as ProfileRow[]) {
    if (profile.email) {
      profiles.set(profile.id, profile.email)
    }
  }

  return profiles
}

async function userIdsByEmail(query: string) {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('id')
    .ilike('email', `%${escapeLike(query)}%`)
    .limit(50)

  if (error) {
    console.error('[Admin Records] Failed to search profiles:', error)
    return [] as string[]
  }

  return ((data || []) as { id: string }[]).map((profile) => profile.id)
}

function safeLimit(value: string | null) {
  const parsed = Number.parseInt(value || '100', 10)
  if (Number.isNaN(parsed)) {
    return 100
  }

  return Math.min(200, Math.max(1, parsed))
}

function safePage(value: string | null) {
  const parsed = Number.parseInt(value || '1', 10)
  if (Number.isNaN(parsed)) return 1
  return Math.max(1, parsed)
}

function safePageSize(value: string | null) {
  const parsed = Number.parseInt(value || '20', 10)
  if (Number.isNaN(parsed)) return 20
  return Math.min(100, Math.max(5, parsed))
}

function pageRange(page: number, pageSize: number) {
  const from = (page - 1) * pageSize
  return { from, to: from + pageSize - 1 }
}

function makePagination(page: number, pageSize: number, total: number) {
  return {
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

function userLabel(userId: string, profiles: Map<string, string>) {
  return profiles.get(userId) || userId
}

function reportDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'

  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function formatDateTime(value: string | null | undefined) {
  if (!value) {
    return '-'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return '-'
  }

  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

function formatDuration(start: string | null | undefined, end: string | null | undefined) {
  if (!start || !end) {
    return '-'
  }

  const startMs = new Date(start).getTime()
  const endMs = new Date(end).getTime()
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs < startMs) {
    return '-'
  }

  const totalSeconds = Math.round((endMs - startMs) / 1000)
  if (totalSeconds < 60) {
    return `${totalSeconds}s`
  }

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}m ${seconds}s`
}

function paymentProvider(record: CreditPackageRow) {
  if (record.stripe_payment_id) {
    return { name: 'Stripe', id: record.stripe_payment_id }
  }

  if (record.paypal_order_id) {
    return { name: 'PayPal', id: record.paypal_order_id }
  }

  if (record.lemon_order_id) {
    return { name: 'Lemon', id: record.lemon_order_id }
  }

  return { name: 'Unknown', id: '-' }
}

function formatMoney(amount: number | string | null, currency: string | null) {
  if (amount === null || amount === undefined || amount === '') {
    return '-'
  }

  const numericAmount = typeof amount === 'number' ? amount : Number.parseFloat(amount)
  if (Number.isNaN(numericAmount)) {
    return `${amount} ${currency || ''}`.trim()
  }

  return `${numericAmount.toFixed(2)} ${currency || 'USD'}`
}

function metadataSummary(metadata: Record<string, unknown> | null) {
  if (!metadata || Object.keys(metadata).length === 0) {
    return '-'
  }

  return JSON.stringify(metadata)
}

function metadataString(metadata: Record<string, unknown> | null, key: string) {
  const value = metadata?.[key]
  return typeof value === 'string' && value.trim() ? value.trim() : ''
}

function incrementMap(map: Map<string, number>, key: string) {
  map.set(key, (map.get(key) || 0) + 1)
}

function topMapEntries(map: Map<string, number>) {
  const entries = Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, value]) => `${key} (${value})`)

  return entries.join(', ') || '-'
}
function escapeLike(value: string) {
  return value.replaceAll('%', '\\%').replaceAll('_', '\\_')
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

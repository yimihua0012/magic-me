import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const WEBMASTERS_BASE = 'https://www.googleapis.com/webmasters/v3'
const INSPECTION_URL =
  'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect'

function matchesSecret(value: string, expected: string) {
  const left = Buffer.from(value)
  const right = Buffer.from(expected)
  return left.length === right.length && timingSafeEqual(left, right)
}

function isAllowedTarget(rawUrl: string) {
  let target: URL
  try {
    target = new URL(rawUrl)
  } catch {
    return false
  }

  if (target.origin === 'https://www.googleapis.com') {
    if (target.pathname === '/webmasters/v3/sites') return true
    return /^\/webmasters\/v3\/sites\/[^/]+\/searchAnalytics\/query$/.test(
      target.pathname,
    )
  }

  return rawUrl === INSPECTION_URL
}

export async function POST(request: Request) {
  const expectedSecret = process.env.GSC_PROXY_SECRET || process.env.CRON_SECRET || ''
  const providedSecret = request.headers.get('x-gsc-proxy-secret') || ''
  if (!expectedSecret || !providedSecret || !matchesSecret(providedSecret, expectedSecret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const accessToken = request.headers.get('x-google-access-token') || ''
  if (!accessToken || accessToken.length < 20) {
    return NextResponse.json({ error: 'Missing Google access token.' }, { status: 400 })
  }

  const payload = await request.json().catch(() => null) as
    | { url?: unknown; method?: unknown; body?: unknown }
    | null
  if (!payload || typeof payload.url !== 'string' || !isAllowedTarget(payload.url)) {
    return NextResponse.json({ error: 'Target is not allowed.' }, { status: 400 })
  }

  const method =
    payload.method === 'POST' ? 'POST' : 'GET'
  if (method === 'GET' && payload.url !== `${WEBMASTERS_BASE}/sites`) {
    return NextResponse.json({ error: 'GET is only allowed for site listing.' }, { status: 400 })
  }
  if (
    method === 'GET' &&
    payload.url === `${WEBMASTERS_BASE}/sites` &&
    payload.body !== undefined
  ) {
    return NextResponse.json({ error: 'GET body is not allowed.' }, { status: 400 })
  }

  try {
    const googleResponse = await fetch(payload.url, {
      method,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      ...(method === 'POST' && payload.body !== undefined
        ? { body: JSON.stringify(payload.body) }
        : {}),
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    })

    const responseText = await googleResponse.text()
    return new NextResponse(responseText, {
      status: googleResponse.status,
      headers: {
        'Content-Type':
          googleResponse.headers.get('content-type') || 'application/json',
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? `Google request failed: ${error.message}`
            : 'Google request failed.',
      },
      { status: 502 },
    )
  }
}

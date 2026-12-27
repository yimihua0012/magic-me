import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const TOKEN_URL = 'https://oauth2.googleapis.com/token'

function matchesSecret(value: string, expected: string) {
  const left = Buffer.from(value)
  const right = Buffer.from(expected)
  return left.length === right.length && timingSafeEqual(left, right)
}

export async function POST(request: Request) {
  const expectedSecret = process.env.GSC_PROXY_SECRET || process.env.CRON_SECRET || ''
  const providedSecret = request.headers.get('x-gsc-proxy-secret') || ''
  if (!expectedSecret || !providedSecret || !matchesSecret(providedSecret, expectedSecret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = await request.json().catch(() => null) as
    | {
        grant_type?: unknown
        client_id?: unknown
        client_secret?: unknown
        refresh_token?: unknown
        assertion?: unknown
      }
    | null

  if (!payload || typeof payload.grant_type !== 'string') {
    return NextResponse.json({ error: 'Invalid token request.' }, { status: 400 })
  }

  const form = new URLSearchParams()
  if (payload.grant_type === 'refresh_token') {
    if (
      typeof payload.client_id !== 'string' ||
      typeof payload.client_secret !== 'string' ||
      typeof payload.refresh_token !== 'string'
    ) {
      return NextResponse.json({ error: 'Incomplete refresh token request.' }, { status: 400 })
    }
    form.set('grant_type', 'refresh_token')
    form.set('client_id', payload.client_id)
    form.set('client_secret', payload.client_secret)
    form.set('refresh_token', payload.refresh_token)
  } else if (payload.grant_type === 'urn:ietf:params:oauth:grant-type:jwt-bearer') {
    if (typeof payload.assertion !== 'string') {
      return NextResponse.json({ error: 'Missing service account assertion.' }, { status: 400 })
    }
    form.set('grant_type', payload.grant_type)
    form.set('assertion', payload.assertion)
  } else {
    return NextResponse.json({ error: 'Unsupported grant type.' }, { status: 400 })
  }

  try {
    const tokenResponse = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    })
    const responseText = await tokenResponse.text()
    return new NextResponse(responseText, {
      status: tokenResponse.status,
      headers: {
        'Content-Type':
          tokenResponse.headers.get('content-type') || 'application/json',
        'Cache-Control': 'no-store',
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Google token request failed.' },
      { status: 502 },
    )
  }
}

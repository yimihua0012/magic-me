'use client'

import { useCallback, useEffect, useState } from 'react'
import { Activity, CalendarRange, Clock, RefreshCw, UserPlus, Users } from 'lucide-react'
import AdminPageFrame from '@/components/admin/admin-page-frame'
import { useAdminAuth } from '@/components/admin/admin-auth'
import Button from '@/components/ui/button'
import Card from '@/components/ui/card'
import type { Locale } from '@/lib/i18n'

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

type TrafficDailyRow = TrafficBreakdownRow & {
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

type TrafficDailyLanguageRow = TrafficBreakdownRow & {
  date: string
  language: string
}

type TrafficReport = {
  type: 'traffic-analytics'
  title: string
  subtitle: string
  range: { from: string; to: string; days: number }
  summary: TrafficBreakdownRow & { newUsers: number }
  daily: TrafficDailyRow[]
  dailyByLanguage: TrafficDailyLanguageRow[]
  languages: TrafficLanguageRow[]
  sources: TrafficSourceRow[]
  notes: string[]
}

interface AdminTrafficPageViewProps {
  locale?: Locale
}

export default function AdminTrafficPageView({ locale = 'en' }: AdminTrafficPageViewProps) {
  const { accessToken, isAuthorized, isCheckingAuth } = useAdminAuth(locale)
  const initialRange = lastDaysRange(30)
  const [from, setFrom] = useState(initialRange.from)
  const [to, setTo] = useState(initialRange.to)
  const [data, setData] = useState<TrafficReport | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const loadTraffic = useCallback(async (fromDate: string, toDate: string) => {
    if (!accessToken) return

    setIsLoading(true)
    setError('')

    try {
      const params = new URLSearchParams({
        type: 'traffic-analytics',
        from: fromDate,
        to: toDate,
      })
      const response = await fetch(`/api/admin/records?${params.toString()}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      const nextData = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(typeof nextData.error === 'string' ? nextData.error : 'Failed to load traffic analytics.')
      }

      setData(nextData as TrafficReport)
    } catch (reportError) {
      setError(reportError instanceof Error ? reportError.message : 'Failed to load traffic analytics.')
    } finally {
      setIsLoading(false)
    }
  }, [accessToken])

  useEffect(() => {
    if (isAuthorized && accessToken) {
      void loadTraffic(from, to)
    }
  }, [accessToken, from, isAuthorized, loadTraffic, to])

  const applyPreset = (days: number) => {
    const range = lastDaysRange(days)
    setFrom(range.from)
    setTo(range.to)
  }

  return (
    <AdminPageFrame
      locale={locale}
      title={data?.title || 'Traffic Analytics'}
      subtitle={data?.subtitle || 'Review visitors, page views, depth, language, and source.'}
      isCheckingAuth={isCheckingAuth}
      isAuthorized={isAuthorized}
    >
      <div className="space-y-6">
        <Card className="p-4 sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">From</span>
                <input
                  type="date"
                  value={from}
                  max={to}
                  onChange={(event) => setFrom(event.target.value)}
                  className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">To</span>
                <input
                  type="date"
                  value={to}
                  min={from}
                  max={todayKey()}
                  onChange={(event) => setTo(event.target.value)}
                  className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
                />
              </label>
              <Button variant="secondary" size="sm" onClick={() => void loadTraffic(from, to)} disabled={isLoading}>
                <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                Apply
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {[7, 30, 90].map((days) => (
                <Button key={days} variant="secondary" size="sm" onClick={() => applyPreset(days)}>
                  <CalendarRange className="mr-2 h-4 w-4" />
                  Last {days} days
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {isLoading && !data ? (
          <Card className="p-8 text-center">
            <div className="mx-auto mb-4 h-8 w-8 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
            <p className="font-semibold text-slate-700">Loading traffic analytics...</p>
          </Card>
        ) : data ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <SummaryCard icon={Users} label="Unique visitors" value={formatNumber(data.summary.visitors)} note={`${formatNumber(data.summary.unidentifiedVisitorViews)} legacy views without visitor ID`} />
              <SummaryCard icon={UserPlus} label="New users" value={formatNumber(data.summary.newUsers)} note="Profiles created in this range" />
              <SummaryCard icon={Activity} label="Page views" value={formatNumber(data.summary.pageViews)} note={`${data.range.from} to ${data.range.to}`} />
              <SummaryCard icon={CalendarRange} label="Known sessions" value={formatNumber(data.summary.sessions)} note={`${formatNumber(data.summary.historicalSessionlessViews)} views before session tracking`} />
              <SummaryCard icon={Activity} label="Average depth" value={`${data.summary.averageDepth.toFixed(2)} pages`} note="Pages per known session" />
              <SummaryCard icon={Clock} label="Average session time" value={formatDuration(data.summary.averageSessionDurationMs)} note={`${formatNumber(data.summary.sessionsWithDuration)} sessions with duration`} />
              <SummaryCard icon={Clock} label="Average page time" value={formatDuration(data.summary.averagePageDurationMs)} note={`${formatNumber(data.summary.durationSamples)} duration samples`} />
            </div>

            <Card className="overflow-hidden">
              <TableHeading title="Daily traffic" description="Every date in the selected range is included, including days with no traffic." />
              <TrafficTable
                columns={['Date', 'New users', 'Visitors', 'Page views', 'Sessions', 'Avg. depth', 'Active time', 'Avg. session', 'Top language', 'Top source']}
                rows={data.daily.map((row) => [
                  row.date,
                  formatNumber(row.newUsers),
                  formatNumber(row.visitors),
                  formatNumber(row.pageViews),
                  formatNumber(row.sessions),
                  row.averageDepth.toFixed(2),
                  formatDuration(row.totalDurationMs),
                  formatDuration(row.averageSessionDurationMs),
                  row.topLanguage,
                  row.topSource,
                ])}
              />
            </Card>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="overflow-hidden">
                <TableHeading title="By language" description="Unique visitors and depth split by page language." />
                <TrafficTable
                  columns={['Language', 'Visitors', 'Page views', 'Sessions', 'Avg. depth', 'Active time']}
                  rows={data.languages.map((row) => [
                    row.language.toUpperCase(),
                    formatNumber(row.visitors),
                    formatNumber(row.pageViews),
                    formatNumber(row.sessions),
                    row.averageDepth.toFixed(2),
                    formatDuration(row.totalDurationMs),
                  ])}
                />
              </Card>

              <Card className="overflow-hidden">
                <TableHeading title="By source" description="UTM, source parameter, external domain, internal navigation, or direct traffic." />
                <TrafficTable
                  columns={['Source', 'Visitors', 'Page views', 'Sessions', 'Avg. depth', 'Active time']}
                  rows={data.sources.map((row) => [
                    row.source,
                    formatNumber(row.visitors),
                    formatNumber(row.pageViews),
                    formatNumber(row.sessions),
                    row.averageDepth.toFixed(2),
                    formatDuration(row.totalDurationMs),
                  ])}
                />
              </Card>
            </div>

            <Card className="overflow-hidden">
              <TableHeading title="Daily language detail" description="Daily visitor, page view, and depth values for each language." />
              <TrafficTable
                columns={['Date', 'Language', 'Visitors', 'Page views', 'Sessions', 'Avg. depth', 'Active time']}
                rows={data.dailyByLanguage.map((row) => [
                  row.date,
                  row.language.toUpperCase(),
                  formatNumber(row.visitors),
                  formatNumber(row.pageViews),
                  formatNumber(row.sessions),
                  row.averageDepth.toFixed(2),
                  formatDuration(row.totalDurationMs),
                ])}
              />
            </Card>

            <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              {data.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </AdminPageFrame>
  )
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: typeof Activity
  label: string
  value: string
  note: string
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
        <Icon className="h-4 w-4 text-blue-600" />
        {label}
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{note}</p>
    </Card>
  )
}

function TableHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  )
}

function TrafficTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((column) => (
              <th key={column} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-600">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-500">No traffic in this range.</td>
            </tr>
          ) : rows.map((row, rowIndex) => (
            <tr key={`${row.join('|')}-${rowIndex}`} className="hover:bg-slate-50">
              {row.map((value, columnIndex) => (
                <td key={`${value}-${columnIndex}`} className="max-w-[320px] whitespace-nowrap px-4 py-3 text-slate-700">
                  <span className="block truncate">{value}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function lastDaysRange(days: number) {
  const to = todayKey()
  return {
    from: shiftDateKey(to, -(days - 1)),
    to,
  }
}

function todayKey() {
  return dateKey(new Date())
}

function shiftDateKey(value: string, days: number) {
  return dateKey(new Date(new Date(`${value}T00:00:00+08:00`).getTime() + days * 24 * 60 * 60 * 1000))
}

function dateKey(value: Date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(value)
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

function formatDuration(value: number) {
  if (!Number.isFinite(value) || value <= 0) return '0s'
  const totalSeconds = Math.round(value / 1000)
  if (totalSeconds < 60) return `${totalSeconds}s`
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes < 60) return `${minutes}m ${seconds}s`
  const hours = Math.floor(minutes / 60)
  return `${hours}h ${minutes % 60}m`
}

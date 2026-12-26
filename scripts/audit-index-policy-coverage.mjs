import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

const policySource = readFileSync('src/lib/seo-index-demotions.ts', 'utf8')
const demotedKeys = new Set(
  [...policySource.matchAll(/"([a-z]{2}):([^"]+)"/g)].map((match) => `${match[1]}:${match[2]}`),
)

const rows = []
for (let from = 0; ; from += 1000) {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('locale,slug')
    .eq('status', 'published')
    .order('id')
    .range(from, from + 999)

  if (error) {
    console.error(`Could not read blog_posts: ${error.message}`)
    process.exit(1)
  }

  rows.push(...(data || []))
  if (!data || data.length < 1000) break
}

const publishedKeys = new Set(rows.map((row) => `${row.locale}:${row.slug}`))
const byLocale = new Map()

for (const row of rows) {
  const locale = row.locale || 'unknown'
  const stats = byLocale.get(locale) || { published: 0, demoted: 0, indexable: 0 }
  const key = `${locale}:${row.slug}`
  stats.published += 1
  if (demotedKeys.has(key)) stats.demoted += 1
  else stats.indexable += 1
  byLocale.set(locale, stats)
}

const orphanDemotions = [...demotedKeys].filter((key) => !publishedKeys.has(key))

console.log(
  JSON.stringify(
    {
      publishedBlogPosts: rows.length,
      demotedBlogPostsMatched: rows.length - rows.filter((row) => !demotedKeys.has(`${row.locale}:${row.slug}`)).length,
      indexableBlogPosts: rows.filter((row) => !demotedKeys.has(`${row.locale}:${row.slug}`)).length,
      orphanDemotions,
      byLocale: Object.fromEntries([...byLocale.entries()].sort()),
    },
    null,
    2,
  ),
)

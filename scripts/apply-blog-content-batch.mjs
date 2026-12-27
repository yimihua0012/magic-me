import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createClient } from '@supabase/supabase-js'

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return

  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (!match || process.env[match[1]]) continue

    let value = match[2].trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    process.env[match[1]] = value
  }
}

loadEnv(new URL('../.env.local', import.meta.url))

const inputPath = process.argv[2]
const dryRun = process.argv.includes('--dry-run')
const backupDirIndex = process.argv.indexOf('--backup-dir')
const backupDir = backupDirIndex >= 0 ? process.argv[backupDirIndex + 1] : ''

if (!inputPath) {
  console.error('Usage: node scripts/apply-blog-content-batch.mjs <content-file> [--dry-run]')
  process.exit(1)
}

const { articles } = await import(pathToFileURL(path.resolve(inputPath)).href)

if (!Array.isArray(articles) || articles.length === 0) {
  console.error('The content file must export a non-empty articles array.')
  process.exit(1)
}

if (
  !dryRun &&
  (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.')
  process.exit(1)
}

const supabase = dryRun
  ? null
  : createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } },
    )

const results = []

for (const article of articles) {
  const { locale, slug } = article
  if (!locale || !slug) {
    throw new Error('Every article update requires locale and slug.')
  }

  if (!article.content?.sections?.length) {
    throw new Error(`${locale}/${slug} has no content sections.`)
  }

  if (dryRun) {
    results.push({
      locale,
      slug,
      title: article.title,
      sections: article.content.sections.length,
      dryRun: true,
    })
    continue
  }

  const existing = await supabase
    .from('blog_posts')
    .select('*')
    .eq('locale', locale)
    .eq('slug', slug)
    .maybeSingle()

  if (existing.error) throw existing.error
  if (!existing.data) throw new Error(`Published row not found: ${locale}/${slug}`)

  if (backupDir) {
    fs.mkdirSync(backupDir, { recursive: true })
    const backupPath = path.join(backupDir, `${locale}-${slug}.json`)
    fs.writeFileSync(backupPath, `${JSON.stringify(existing.data, null, 2)}\n`)
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .update({
      title: article.title,
      description: article.description,
      keywords: article.keywords,
      category: article.category,
      cover_image_url: article.cover_image_url,
      cover_image_alt: article.cover_image_alt,
      intro: article.intro,
      content: article.content,
      seo_enhancement: article.seo_enhancement,
      localized_slugs: article.localized_slugs || { [locale]: slug },
      submitted_to_bing: false,
      updated_at: new Date().toISOString(),
    })
    .eq('id', existing.data.id)
    .select('id,locale,slug,title,status,updated_at')
    .single()

  if (error) throw error
  results.push(data)
}

console.log(JSON.stringify({ count: results.length, results }, null, 2))

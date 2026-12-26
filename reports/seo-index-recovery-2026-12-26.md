# SEO index recovery — 2026-12-26

## Evidence used

- Google Search Console coverage export for magic-headshot.com
- Google Search Console page performance export
- Current public XML sitemaps
- Current Supabase published blog inventory

The indexed page count fell from 1,259 to 299 while 496 URLs were reported as
`Crawled - currently not indexed`. The sitemap contained 1,189 URLs, including
1,038 blog URLs.

## Implemented changes

- Added an explicit locale + slug demotion policy for low-signal articles.
- Applied `noindex, follow` to demoted articles while keeping them publicly
  accessible.
- Removed demoted articles from XML sitemaps, blog indexes, categories, related
  links, and static generation.
- Changed localized sitemap and category handling so it uses the same index
  policy as English pages.
- Added 301 redirects for five legacy category URLs that had search impressions
  but currently returned 404.
- Replaced the sitemap's per-post alternate-language database lookups with one
  lightweight batch query and in-memory alternate-group construction.
- Disabled Fast Content cron publishing by default. It now requires the explicit
  environment flag `FAST_CONTENT_CRON_ENABLED=true`.
- Added an audit command for demotion coverage.

## Verified results

| Check | Before | After |
| --- | ---: | ---: |
| Sitemap URLs | 1,189 | 367 |
| English sitemap URLs | 674 | 155 |
| Production static pages | 1,334 | 523 |
| Cold sitemap response (local) | 119.5s | 4.5s |
| Warm sitemap response (local) | 119.5s | 0.5s |

The current CMS inventory contains 981 published articles:

- 811 are matched by the demotion list.
- 170 CMS articles remain indexable.
- All 18 hand-written English static articles remain indexable.

## Validation

- TypeScript check passed.
- ESLint on changed files passed.
- Next.js production build passed.
- Demoted English and localized articles return `noindex`.
- Priority pages remain indexable.
- Five legacy category URLs return the intended 301 redirects.
- Localized sitemaps return `200`.

The existing `check-multilingual-config.mjs` still stops at the pre-existing
`admin blog UI must expose the editable DeepSeek draft generator` assertion.
The complete CMS SEO check now skips demoted articles, but it still reports
quality-gate failures for retained articles and queued Fast Content keywords;
the queue should be cleaned before any automatic publishing is enabled.

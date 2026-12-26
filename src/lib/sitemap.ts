import type { MetadataRoute } from 'next'
import { appConfig } from '@/lib/config'
import { blogGeneratedPortraitImages, blogPosts, sampleComparisons } from '@/lib/seo-content'
import { DEFAULT_LOCALE, LOCALES, ROUTED_LOCALES, type Locale, localePath } from '@/lib/i18n'
import {
  getBlogCategoriesFromPosts,
  getSitemapBlogPostsByLocale,
  type BlogCategorySummary,
  type BlogPostWithMeta,
} from '@/lib/blog-store'
import { shouldIndexBlogPost, shouldIndexCategory } from '@/lib/seo-index-policy'
import { getSamplePictures } from '@/lib/sample-pictures'
import { sampleGalleryPath } from '@/lib/sample-gallery-content'
import { photoToolPages } from '@/lib/photo-tool-page-content'

const siteUrl = appConfig.url.replace(/\/$/, '')
const lastModified = new Date('2026-07-03T00:00:00.000Z')

type SitemapRoute = {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
  images?: string[]
  languageAlternates?: SitemapLanguageAlternates
}

type SitemapLanguageAlternates = Partial<Record<Locale | 'x-default', string>>

type SitemapEntry = MetadataRoute.Sitemap[number] & {
  images?: string[]
  languageAlternates?: SitemapLanguageAlternates
}

const defaultSeoImage = `/home-pages/${encodeURIComponent('Ai headshot-linkedin-professional.jpg')}`
const homeImages = [
  defaultSeoImage,
  '/home-pages/headshot-linkedin-professional1.jpeg',
  '/home-pages/headshot-linkedin-professional2.jpeg',
  '/home-pages/headshot-linkedin-professional3.jpg',
]
const sampleImages = sampleComparisons.flatMap((comparison) => [
  comparison.original.src,
  ...comparison.generated.map((image) => image.src),
])
const blogImages = blogGeneratedPortraitImages.map((image) => image.src)

const englishStaticRoutes: SitemapRoute[] = [
  { path: '', changeFrequency: 'weekly', priority: 1, images: homeImages },
  { path: '/landing', changeFrequency: 'monthly', priority: 0.7, images: ['/landing-headshot-showcase.png'] },
  { path: '/ai-headshot-linkedin', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: sampleGalleryPath, changeFrequency: 'weekly', priority: 0.8 },
  { path: '/ai-headshot-corporate', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-resume', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-studio-style', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-professional-photo', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9, images: [defaultSeoImage] },
  { path: '/free-id-photo-tool', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/photo-tools', changeFrequency: 'weekly', priority: 0.8 },
  ...photoToolPages.map((page) => ({
    path: page.path,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  { path: '/questions', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/sample', changeFrequency: 'monthly', priority: 0.8, images: sampleImages },
  { path: '/sitemap', changeFrequency: 'monthly', priority: 0.4 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8, images: blogImages },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/refund', changeFrequency: 'yearly', priority: 0.3 },
]

const localizedStaticRoutes: SitemapRoute[] = [
  { path: '', changeFrequency: 'weekly', priority: 1, images: homeImages },
  { path: '/landing', changeFrequency: 'monthly', priority: 0.7, images: ['/landing-headshot-showcase.png'] },
  { path: '/ai-headshot-linkedin', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: sampleGalleryPath, changeFrequency: 'weekly', priority: 0.8 },
  { path: '/ai-headshot-corporate', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-resume', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-studio-style', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/ai-headshot-professional-photo', changeFrequency: 'monthly', priority: 0.8, images: [defaultSeoImage] },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9, images: [defaultSeoImage] },
  { path: '/free-id-photo-tool', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/photo-tools', changeFrequency: 'weekly', priority: 0.8 },
  ...photoToolPages.map((page) => ({
    path: page.path,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  { path: '/questions', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/sample', changeFrequency: 'monthly', priority: 0.8, images: sampleImages },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/refund', changeFrequency: 'yearly', priority: 0.3 },
]

// Add localized routes here only after the corresponding pages are implemented.
function localizedUrl(locale: Locale, path: string) {
  return `${siteUrl}${localePath(locale, path)}`
}

function absoluteAssetUrl(path: string) {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

function absoluteLanguageAlternates(alternates: SitemapLanguageAlternates): SitemapLanguageAlternates {
  return Object.fromEntries(
    Object.entries(alternates).map(([locale, path]) => [
      locale,
      path.startsWith('http://') || path.startsWith('https://') ? path : absoluteAssetUrl(path),
    ])
  ) as SitemapLanguageAlternates
}

function languageAlternatesForSitemapPath(path: string): SitemapLanguageAlternates | undefined {
  if (path === '/sitemap') return undefined

  const alternates = Object.fromEntries(
    LOCALES.map((locale) => [locale, localizedUrl(locale, path)])
  ) as SitemapLanguageAlternates
  alternates['x-default'] = localizedUrl(DEFAULT_LOCALE, path)
  return alternates
}

function toSitemapEntry(locale: Locale, route: SitemapRoute): SitemapEntry {
  return {
    url: localizedUrl(locale, route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images?.map(absoluteAssetUrl),
    languageAlternates: route.languageAlternates ?? languageAlternatesForSitemapPath(route.path),
  }
}

type PublishedPostsByLocale = Record<Locale, BlogPostWithMeta[]>

type BlogAlternateGroups = Record<string, Partial<Record<Locale, string>>>

type SitemapBlogContext = {
  indexablePostsByLocale: PublishedPostsByLocale
  categoriesByLocale: Record<Locale, BlogCategorySummary[]>
  indexableCategoriesByLocale: Record<Locale, BlogCategorySummary[]>
  alternateGroups: BlogAlternateGroups
  blogIndexLanguageAlternates: SitemapLanguageAlternates
}

function createSitemapBlogContext(postsByLocale: PublishedPostsByLocale): SitemapBlogContext {
  const indexablePostsByLocale = Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      (postsByLocale[locale] || []).filter(shouldIndexBlogPost),
    ]),
  ) as PublishedPostsByLocale

  const categoriesByLocale = Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      getBlogCategoriesFromPosts(indexablePostsByLocale[locale], locale),
    ]),
  ) as Record<Locale, BlogCategorySummary[]>

  const indexableCategoriesByLocale = Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      categoriesByLocale[locale].filter(shouldIndexCategory),
    ]),
  ) as Record<Locale, BlogCategorySummary[]>

  const alternateGroups: BlogAlternateGroups = {}
  for (const locale of LOCALES) {
    for (const post of indexablePostsByLocale[locale]) {
      if (post.source !== 'cms' || !post.translationGroupId) continue
      alternateGroups[post.translationGroupId] ||= {}
      alternateGroups[post.translationGroupId][locale] = post.slug
    }
  }

  const blogIndexPaths: SitemapLanguageAlternates = {
    en: localePath(DEFAULT_LOCALE, '/blog'),
    'x-default': localePath(DEFAULT_LOCALE, '/blog'),
  }
  for (const locale of ROUTED_LOCALES) {
    if (indexablePostsByLocale[locale].length > 0) {
      blogIndexPaths[locale] = localePath(locale, '/blog')
    }
  }

  return {
    indexablePostsByLocale,
    categoriesByLocale,
    indexableCategoriesByLocale,
    alternateGroups,
    blogIndexLanguageAlternates: absoluteLanguageAlternates(blogIndexPaths),
  }
}

function postLanguageAlternates(post: BlogPostWithMeta, groups: BlogAlternateGroups): SitemapLanguageAlternates {
  const alternates: SitemapLanguageAlternates = {}

  if (!post.translationGroupId || post.source === 'static') {
    alternates[post.locale] = localePath(post.locale, `/blog/${post.slug}`)
    if (post.locale === DEFAULT_LOCALE) {
      alternates['x-default'] = localePath(DEFAULT_LOCALE, `/blog/${post.slug}`)
    }
    return alternates
  }

  const group = groups[post.translationGroupId] || {}
  for (const locale of LOCALES) {
    const slug = group[locale]
    if (slug) alternates[locale] = localePath(locale, `/blog/${slug}`)
  }

  alternates[post.locale] ||= localePath(post.locale, `/blog/${post.slug}`)
  alternates['x-default'] = alternates.en || localePath(post.locale, `/blog/${post.slug}`)
  return alternates
}

function categoryLanguageAlternates(
  category: BlogCategorySummary,
  categoriesByLocale: Record<Locale, BlogCategorySummary[]>,
): SitemapLanguageAlternates {
  const alternates: SitemapLanguageAlternates = {
    [category.locale]: localePath(category.locale, `/blog/category/${category.slug}`),
  }
  const translationGroupIds = new Set(
    category.posts.map((post) => post.translationGroupId).filter((id): id is string => Boolean(id)),
  )

  for (const locale of LOCALES) {
    if (locale === category.locale) continue
    const matchingCategory = categoriesByLocale[locale].find((candidate) => (
      candidate.slug === category.slug ||
      candidate.posts.some((post) => post.translationGroupId && translationGroupIds.has(post.translationGroupId))
    ))
    if (matchingCategory) {
      alternates[locale] = localePath(locale, `/blog/category/${matchingCategory.slug}`)
    }
  }

  alternates['x-default'] = alternates.en || localePath(category.locale, `/blog/category/${category.slug}`)
  return alternates
}

async function buildSitemapForLocale(locale: Locale, context: SitemapBlogContext): Promise<SitemapEntry[]> {
  const indexablePosts = context.indexablePostsByLocale[locale]
  const indexableCategories = context.indexableCategoriesByLocale[locale]
  const samplePictureImages = (await getSamplePictures(locale)).map((picture) => picture.imageUrl)
  const blogIndexLanguageAlternates = context.blogIndexLanguageAlternates

  if (locale === DEFAULT_LOCALE) {
    const blogPostLanguageAlternates = indexablePosts.map((post) => (
      absoluteLanguageAlternates(postLanguageAlternates(post, context.alternateGroups))
    ))
    const blogCategoryLanguageAlternates = indexableCategories.map((category) => (
      absoluteLanguageAlternates(categoryLanguageAlternates(category, context.categoriesByLocale))
    ))

    const staticRoutes = englishStaticRoutes.map((route) => toSitemapEntry(
      locale,
      withBlogIndexLanguageAlternates(withSampleGalleryImages(route, samplePictureImages), blogIndexLanguageAlternates)
    ))
    const blogRoutes = indexablePosts.map((post, index) => ({
      url: localizedUrl(locale, `/blog/${post.slug}`),
      lastModified: post.updatedAt ? new Date(post.updatedAt) : lastModified,
      changeFrequency: 'monthly' as const,
      priority: index < 11 ? 0.7 : 0.6,
      images: [
        absoluteAssetUrl(post.coverImage?.url || blogImages[index % blogImages.length] || defaultSeoImage),
      ],
      languageAlternates: blogPostLanguageAlternates[index],
    }))
    const categoryRoutes = indexableCategories.map((category, index) => ({
      url: localizedUrl(locale, `/blog/category/${category.slug}`),
      lastModified: latestPostDate(category.posts),
      changeFrequency: 'weekly' as const,
      priority: index < 10 ? 0.65 : 0.55,
      images: [
        absoluteAssetUrl(category.posts[0]?.coverImage?.url || blogImages[index % blogImages.length] || defaultSeoImage),
      ],
      languageAlternates: blogCategoryLanguageAlternates[index],
    }))

    return [...staticRoutes, ...categoryRoutes, ...blogRoutes]
  }

  const blogPostLanguageAlternates = indexablePosts.map((post) => (
    absoluteLanguageAlternates(postLanguageAlternates(post, context.alternateGroups))
  ))
  const blogCategoryLanguageAlternates = indexableCategories.map((category) => (
    absoluteLanguageAlternates(categoryLanguageAlternates(category, context.categoriesByLocale))
  ))

  const staticRoutes = localizedStaticRoutes.map((route) => toSitemapEntry(locale, withSampleGalleryImages(route, samplePictureImages)))
  const hasLocalizedBlog = indexablePosts.length > 0
  const blogIndexRoute = hasLocalizedBlog
    ? [toSitemapEntry(locale, { path: '/blog', changeFrequency: 'weekly', priority: 0.7, images: blogImages, languageAlternates: blogIndexLanguageAlternates })]
    : []
  const blogRoutes = indexablePosts.map((post, index) => ({
    url: localizedUrl(locale, `/blog/${post.slug}`),
    lastModified: post.updatedAt ? new Date(post.updatedAt) : lastModified,
    changeFrequency: 'monthly' as const,
    priority: index < 11 ? 0.65 : 0.55,
    images: [
      absoluteAssetUrl(post.coverImage?.url || blogImages[index % blogImages.length] || defaultSeoImage),
    ],
    languageAlternates: blogPostLanguageAlternates[index],
  }))
  const categoryRoutes = indexableCategories.map((category, index) => ({
    url: localizedUrl(locale, `/blog/category/${category.slug}`),
    lastModified: latestPostDate(category.posts),
    changeFrequency: 'weekly' as const,
    priority: index < 10 ? 0.6 : 0.5,
    images: [
      absoluteAssetUrl(category.posts[0]?.coverImage?.url || blogImages[index % blogImages.length] || defaultSeoImage),
    ],
    languageAlternates: blogCategoryLanguageAlternates[index],
  }))

  return [...staticRoutes, ...blogIndexRoute, ...categoryRoutes, ...blogRoutes]
}

export async function getSitemapForLocale(locale: Locale): Promise<SitemapEntry[]> {
  const postsByLocale = await getSitemapBlogPostsByLocale()
  const context = createSitemapBlogContext(postsByLocale)
  return buildSitemapForLocale(locale, context)
}

function withSampleGalleryImages(route: SitemapRoute, images: string[]): SitemapRoute {
  if (route.path !== sampleGalleryPath || images.length === 0) return route
  return { ...route, images }
}

function withBlogIndexLanguageAlternates(route: SitemapRoute, languageAlternates: SitemapLanguageAlternates): SitemapRoute {
  if (route.path !== '/blog') return route
  return { ...route, languageAlternates }
}

function latestPostDate(posts: { updatedAt?: string; publishedAt?: string }[]) {
  const dates = posts
    .map((post) => new Date(post.updatedAt || post.publishedAt || lastModified).getTime())
    .filter((time) => !Number.isNaN(time))
  if (dates.length === 0) return lastModified
  return new Date(Math.max(...dates))
}

export async function getAllSitemaps(): Promise<SitemapEntry[]> {
  const postsByLocale = await getSitemapBlogPostsByLocale()
  const context = createSitemapBlogContext(postsByLocale)
  const entries = await Promise.all(LOCALES.map((locale) => buildSitemapForLocale(locale, context)))
  return entries.flat()
}

export function getSitemapIndexEntries() {
  return [
    { locale: DEFAULT_LOCALE, url: `${siteUrl}/sitemap.xml` },
    ...ROUTED_LOCALES.map((locale) => ({
      locale,
      url: `${siteUrl}/sitemap-${locale}.xml`,
    })),
  ] as const
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function renderSitemapXml(entries: SitemapEntry[]) {
  const hasImages = entries.some((entry) => entry.images?.length)
  const hasLanguageAlternates = entries.some((entry) => entry.languageAlternates && Object.keys(entry.languageAlternates).length > 0)
  const urls = entries
    .map((entry) => {
      const lastModified = entry.lastModified
        ? `    <lastmod>${new Date(entry.lastModified).toISOString()}</lastmod>`
        : ''
      const changeFrequency = entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>` : ''
      const priority = typeof entry.priority === 'number' ? `    <priority>${entry.priority.toFixed(1)}</priority>` : ''
      const images = entry.images?.map((image) => (
        [
          '    <image:image>',
          `      <image:loc>${escapeXml(image)}</image:loc>`,
          '    </image:image>',
        ].join('\n')
      )).join('\n') || ''
      const languageAlternates = Object.entries(entry.languageAlternates || {})
        .map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`)
        .join('\n')

      return [
        '  <url>',
        `    <loc>${escapeXml(entry.url)}</loc>`,
        languageAlternates,
        lastModified,
        changeFrequency,
        priority,
        images,
        '  </url>',
      ].filter(Boolean).join('\n')
    })
    .join('\n')

  const imageNamespace = hasImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : ''
  const xhtmlNamespace = hasLanguageAlternates ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : ''
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageNamespace}${xhtmlNamespace}>`,
    urls,
    '</urlset>',
  ].join('\n')
}

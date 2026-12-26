import 'server-only'

import type { BlogCategorySummary, BlogPostWithMeta } from '@/lib/blog-store'
import { demotedBlogPostKeys as generatedDemotedBlogPostKeys } from '@/lib/seo-index-demotions'

/**
 * Explicit, per-article SEO index policy.
 *
 * Every decision is made by listing the exact locale + slug, not by category
 * rules or slug patterns. Demoted articles stay publicly accessible while
 * being removed from the sitemap and receiving `noindex, follow`.
 *
 * Hand-written English static posts are always kept indexable.
 */

// Backward-compatible manual English-only override list.
export const demotedBlogPostSlugs: string[] = [
  // Add English CMS article slugs to demote, for example:
  // 'some-weak-ai-article',
]

export const demotedBlogCategorySlugs: string[] = [
  'seo-blog',
  'urgent-updates',
]

export const demotedBlogPostKeys = [
  ...generatedDemotedBlogPostKeys,
  ...demotedBlogPostSlugs.map((slug) => `en:${slug}`),
] as const

const demotedPostKeySet = new Set<string>(demotedBlogPostKeys)
const demotedCategorySlugSet = new Set(demotedBlogCategorySlugs)

function blogPostIndexKey(post: BlogPostWithMeta) {
  return `${post.locale}:${post.slug}`
}

export function shouldIndexBlogPost(post: BlogPostWithMeta) {
  if (post.source === 'static') return true
  return !demotedPostKeySet.has(blogPostIndexKey(post))
}

export function shouldIndexCategory(category: BlogCategorySummary) {
  return !demotedCategorySlugSet.has(category.slug)
}

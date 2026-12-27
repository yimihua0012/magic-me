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

// Reviewed articles that have been materially improved must remain indexable
// even if a generated performance snapshot previously placed them in the
// demotion list. Keep entries as explicit locale:slug keys.
export const promotedBlogPostKeys: string[] = [
  'en:professional-headshot-in-suit-and-tie',
  'en:male-professional-headshot-in-suit',
  'en:budget-friendly-professional-headshot-packages',
  'en:change-remove-background-headshot',
  'ja:image-circular-cropping-guide',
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
const promotedPostKeySet = new Set<string>(promotedBlogPostKeys)
const demotedCategorySlugSet = new Set(demotedBlogCategorySlugs)

function blogPostIndexKey(post: BlogPostWithMeta) {
  return `${post.locale}:${post.slug}`
}

export function shouldIndexBlogPost(post: BlogPostWithMeta) {
  if (post.source === 'static') return true
  const key = blogPostIndexKey(post)
  if (promotedPostKeySet.has(key)) return true
  return !demotedPostKeySet.has(key)
}

export function shouldIndexCategory(category: BlogCategorySummary) {
  return !demotedCategorySlugSet.has(category.slug)
}

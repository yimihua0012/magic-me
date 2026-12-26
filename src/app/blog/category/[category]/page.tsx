import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogCategoryPageView from '@/components/blog/blog-category-page-view'
import StaticMarketingShell from '@/components/seo/static-marketing-shell'
import { getBlogCategorySeoContent } from '@/lib/blog-category-content'
import {
  blogCategoryPath,
  getBlogCategoryLanguageAlternates,
  getPublishedBlogCategories,
  getPublishedBlogCategory,
} from '@/lib/blog-store'
import { shouldIndexBlogPost, shouldIndexCategory } from '@/lib/seo-index-policy'

export const revalidate = 600

type BlogCategoryPageProps = {
  params: Promise<{
    category: string
  }>
}

export async function generateStaticParams() {
  const categories = await getPublishedBlogCategories('en')
  return categories.filter(shouldIndexCategory).map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: BlogCategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params
  const rawCategory = await getPublishedBlogCategory(categorySlug, 'en')
  const category = rawCategory ? withIndexablePosts(rawCategory) : undefined

  if (!category || category.count === 0) {
    return {
      title: 'Blog Category',
    }
  }

  const content = getBlogCategorySeoContent('en', category)

  return {
    title: content.title,
    description: content.description,
    keywords: content.keywords,
    robots: shouldIndexCategory(category) ? undefined : { index: false, follow: true },
    alternates: {
      canonical: blogCategoryPath('en', category.slug),
      languages: await getBlogCategoryLanguageAlternates(category),
    },
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'website',
      url: blogCategoryPath('en', category.slug),
      images: ['/api/og'],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.title,
      description: content.description,
      images: ['/api/og'],
    },
  }
}

export default async function BlogCategoryPage({ params }: BlogCategoryPageProps) {
  const { category: categorySlug } = await params
  const rawCategory = await getPublishedBlogCategory(categorySlug, 'en')
  const category = rawCategory ? withIndexablePosts(rawCategory) : undefined

  if (!category || category.count === 0) {
    notFound()
  }

  const content = getBlogCategorySeoContent('en', category)

  return (
    <StaticMarketingShell>
      <BlogCategoryPageView locale="en" category={category} content={content} />
    </StaticMarketingShell>
  )
}

function withIndexablePosts(category: Awaited<ReturnType<typeof getPublishedBlogCategory>>) {
  if (!category) return undefined
  const posts = category.posts.filter(shouldIndexBlogPost)
  return {
    ...category,
    posts,
    count: posts.length,
  }
}

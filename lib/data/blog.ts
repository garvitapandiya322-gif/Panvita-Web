import { cache } from 'react'
import { connectDB } from '@/lib/mongodb'
import { Blog } from '@/models/Blog'
import { CATALOG_BLOGS } from '@/lib/data/catalog'
import type { BlogDTO } from '@/types/dto'

function toBlogDTO(doc: Record<string, unknown>): BlogDTO {
  const author = (doc.author as Record<string, unknown> | undefined) ?? {}
  return {
    slug: String(doc.slug),
    title: String(doc.title),
    excerpt: String(doc.excerpt),
    content: String(doc.content),
    category: doc.category as BlogDTO['category'],
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    author: {
      name: String(author.name ?? 'EVPedia Team'),
      avatar: author.avatar ? String(author.avatar) : undefined,
    },
    featuredImage: String(doc.featuredImage ?? ''),
    seo: (doc.seo as BlogDTO['seo']) ?? { metaTitle: String(doc.title), metaDescription: String(doc.excerpt) },
    status: doc.status as BlogDTO['status'],
    publishedAt: doc.publishedAt ? new Date(String(doc.publishedAt)).toISOString() : undefined,
    views: Number(doc.views ?? 0),
    readTime: Number(doc.readTime ?? 5),
  }
}

export async function getPosts(category?: string): Promise<BlogDTO[]> {
  try {
    await connectDB()
    if ((await Blog.countDocuments({ status: 'published' })) > 0) {
      const query: Record<string, unknown> = { status: 'published' }
      if (category) query.category = category
      const docs = await Blog.find(query).sort({ publishedAt: -1 }).lean()
      return docs.map((d) => toBlogDTO(d as unknown as Record<string, unknown>))
    }
  } catch {
    // Fallback gracefully
  }
  return CATALOG_BLOGS.filter(
    (p) => p.status === 'published' && (!category || p.category === category)
  )
}

export async function getLatestPosts(limit = 3): Promise<BlogDTO[]> {
  const posts = await getPosts()
  return posts.slice(0, limit)
}

export const getPost = cache(async (slug: string): Promise<BlogDTO | null> => {
  try {
    await connectDB()
    if ((await Blog.countDocuments({ status: 'published' })) > 0) {
      const doc = await Blog.findOne({ slug, status: 'published' }).lean()
      return doc ? toBlogDTO(doc as unknown as Record<string, unknown>) : null
    }
  } catch {
    // Fallback gracefully
  }
  return CATALOG_BLOGS.find((p) => p.slug === slug && p.status === 'published') ?? null
})

export async function getAllBlogSlugs(): Promise<string[]> {
  try {
    await connectDB()
    const docs = await Blog.find({ status: 'published' }, { slug: 1 }).lean()
    if (docs.length > 0) return docs.map((d) => String(d.slug))
  } catch {
    // Fallback gracefully
  }
  return CATALOG_BLOGS.filter((p) => p.status === 'published').map((p) => p.slug)
}

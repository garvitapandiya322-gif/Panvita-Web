import { NextRequest } from 'next/server'
import { getPosts } from '@/lib/data/blog'

export async function GET(req: NextRequest) {
  try {
    const category = req.nextUrl.searchParams.get('category') ?? undefined
    const posts = await getPosts(category)
    return Response.json({ posts })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to fetch posts' }, { status: 500 })
  }
}

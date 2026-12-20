import { NextRequest } from 'next/server'
import { getPost } from '@/lib/data/blog'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) return Response.json({ error: 'Post not found' }, { status: 404 })
    return Response.json({ post })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to fetch post' }, { status: 500 })
  }
}

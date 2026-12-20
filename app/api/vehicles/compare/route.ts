import { NextRequest } from 'next/server'
import { getVehiclesForCompare } from '@/lib/data/vehicles'

export async function GET(req: NextRequest) {
  try {
    const ids = req.nextUrl.searchParams.get('ids')
    if (!ids) return Response.json({ error: 'ids param required' }, { status: 400 })
    const slugs = ids
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3)
    if (slugs.length === 0) {
      return Response.json({ error: 'Provide at least one vehicle slug' }, { status: 400 })
    }
    const vehicles = await getVehiclesForCompare(slugs)
    return Response.json({ vehicles })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to compare vehicles' }, { status: 500 })
  }
}

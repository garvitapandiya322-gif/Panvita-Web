import { NextRequest } from 'next/server'
import { searchVehicles } from '@/lib/data/vehicles'

export async function GET(req: NextRequest) {
  try {
    const q = (req.nextUrl.searchParams.get('q') ?? '').trim()
    if (q.length < 2) return Response.json({ vehicles: [] })
    const vehicles = await searchVehicles(q)
    return Response.json({ vehicles })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Search failed' }, { status: 500 })
  }
}

import { NextRequest } from 'next/server'
import { getVehicle } from '@/lib/data/vehicles'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const vehicle = await getVehicle(slug)
    if (!vehicle) return Response.json({ error: 'Vehicle not found' }, { status: 404 })
    return Response.json({ vehicle })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to fetch vehicle' }, { status: 500 })
  }
}

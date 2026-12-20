import { NextRequest } from 'next/server'
import { getVehicles, type VehicleFilters } from '@/lib/data/vehicles'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const minRange = searchParams.get('minRange')
    const sort = searchParams.get('sort') as VehicleFilters['sort'] | null

    const vehicles = await getVehicles({
      brand: searchParams.get('brand') ?? undefined,
      category: searchParams.get('category') ?? undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minRange: minRange ? Number(minRange) : undefined,
      sort: sort ?? undefined,
    })

    return Response.json({ vehicles, count: vehicles.length })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to fetch vehicles' }, { status: 500 })
  }
}

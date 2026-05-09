import { NextRequest, NextResponse } from 'next/server';
import { getServices } from '@/lib/api/services.api';
import type { ServiceFilters } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const filters: ServiceFilters = {
    q: sp.get('q') ?? undefined,
    city: sp.get('city') ?? undefined,
    country: sp.get('country') ?? undefined,
    category_id: sp.get('category_id') ?? undefined,
    min_price: sp.get('min_price') ? Number(sp.get('min_price')) : undefined,
    max_price: sp.get('max_price') ? Number(sp.get('max_price')) : undefined,
    min_rating: sp.get('min_rating') ? Number(sp.get('min_rating')) : undefined,
    sort: (sp.get('sort') as ServiceFilters['sort']) ?? undefined,
    page: sp.get('page') ? Number(sp.get('page')) : undefined,
    limit: sp.get('limit') ? Number(sp.get('limit')) : 20,
    lat: sp.get('lat') ? Number(sp.get('lat')) : undefined,
    lng: sp.get('lng') ? Number(sp.get('lng')) : undefined,
    radius: sp.get('radius') ? Number(sp.get('radius')) : undefined,
  };

  const data = await getServices(filters);
  return NextResponse.json(data);
}

import type {
  ServiceFilters,
  ServiceListItem,
  ServiceListResponse,
  ServiceDetail,
  Category,
  FeaturedServiceCompany,
  FeaturedServiceCategory,
} from '@/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getAllCategories } from '@/lib/api/categories.api';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

/** Raw row shape returned by GET /api/v1/services (camelCase, flat). */
interface RawServiceListItem {
  id: string;
  title: string;
  description: string;
  price: number | null;
  isPriceNegotiable: boolean;
  city: string;
  country: string;
  categoryId: string;
  companyId: string;
  imageUrl: string | null;
  averageRating: number | null;
  reviewCount: number;
  distance: number | null;
  createdAt: string;
}

interface RawServiceListResponse {
  items: RawServiceListItem[];
  total: number;
  page: number;
  limit: number;
}

interface RawServiceDetail extends RawServiceListItem {
  isCompleted?: boolean;
  status?: 'active' | 'hidden' | 'deleted';
  images?: Array<{ id: string; imageUrl: string; sortOrder: number }>;
  category?: { id: string; nameEn?: string; nameDe?: string; slug?: string; iconUrl?: string | null };
  company?: { id: string; companyName?: string; logoUrl?: string | null; city?: string | null; country?: string | null; isCertified?: boolean };
  isFavorited?: boolean;
}

async function fetchJson<T>(url: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) return null;
    const body = await res.json();
    if (!body.success) return null;
    // Backend returns paginated payloads as `{ data: items[], meta: { total, page, limit } }`.
    // Detail/featured endpoints just return `{ data: object }`. Rebuild the list-shape here.
    if (Array.isArray(body.data) && body.meta && typeof body.meta.total === 'number') {
      return {
        items: body.data,
        total: body.meta.total,
        page: body.meta.page,
        limit: body.meta.limit,
      } as unknown as T;
    }
    return body.data as T;
  } catch {
    return null;
  }
}

export function buildServicesUrl(filters: ServiceFilters): string {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.city) params.set('city', filters.city);
  if (filters.country) params.set('country', filters.country);
  if (filters.category_id) params.set('category_id', filters.category_id);
  if (filters.min_price != null) params.set('min_price', String(filters.min_price));
  if (filters.max_price != null) params.set('max_price', String(filters.max_price));
  if (filters.min_rating != null) params.set('min_rating', String(filters.min_rating));
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.page) params.set('page', String(filters.page));
  if (filters.limit) params.set('limit', String(filters.limit));
  if (filters.lat != null) params.set('lat', String(filters.lat));
  if (filters.lng != null) params.set('lng', String(filters.lng));
  if (filters.radius != null) params.set('radius', String(filters.radius));
  const qs = params.toString();
  return `${API}/services${qs ? `?${qs}` : ''}`;
}

/**
 * Fetch active companies referenced by `companyIds`. Reads the `companies`
 * table directly because there's no public `/companies` listing endpoint.
 * RLS allows anonymous SELECT for `is_active = true AND is_banned = false`.
 */
async function fetchCompaniesById(companyIds: string[]): Promise<Map<string, FeaturedServiceCompany>> {
  const map = new Map<string, FeaturedServiceCompany>();
  if (companyIds.length === 0) return map;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('companies')
      .select('id, company_name, logo_url, is_certified')
      .in('id', companyIds);
    if (error || !data) return map;
    for (const row of data) {
      map.set(row.id, {
        id: row.id,
        name: row.company_name,
        logo_url: row.logo_url,
        is_certified: !!row.is_certified,
      });
    }
  } catch {
    // Swallow — caller falls back to a placeholder company.
  }
  return map;
}

function categoryToFeatured(c: Category): FeaturedServiceCategory {
  return { id: c.id, name: c.name, slug: c.slug, icon_url: c.icon_url };
}

const FALLBACK_CATEGORY: FeaturedServiceCategory = {
  id: 'unknown',
  name: '—',
  slug: 'unknown',
  icon_url: null,
};

const fallbackCompany = (id: string): FeaturedServiceCompany => ({
  id,
  name: '—',
  logo_url: null,
  is_certified: false,
});

function mapRawServiceDetail(row: RawServiceDetail): ServiceDetail {
  const companyId = row.company?.id ?? row.companyId;
  const categoryId = row.category?.id ?? row.categoryId;
  const categoryName = row.category?.nameEn ?? row.category?.nameDe ?? '—';

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    is_price_negotiable: !!row.isPriceNegotiable,
    status: row.status === 'hidden' ? 'hidden' : 'active',
    city: row.city,
    country: row.country,
    average_rating: row.averageRating ?? 0,
    review_count: row.reviewCount ?? 0,
    cover_image_url: row.imageUrl ?? row.images?.[0]?.imageUrl ?? null,
    company: {
      id: companyId,
      name: row.company?.companyName ?? '—',
      logo_url: row.company?.logoUrl ?? null,
      is_certified: !!row.company?.isCertified,
    },
    category: {
      id: categoryId,
      name: categoryName,
      slug: row.category?.slug ?? categoryName.toLowerCase().replace(/\s+/g, '-'),
      icon_url: row.category?.iconUrl ?? null,
    },
    images: (row.images ?? [])
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((img) => ({ id: img.id, url: img.imageUrl, order: img.sortOrder })),
  };
}

export async function getServices(filters: ServiceFilters = {}): Promise<ServiceListResponse> {
  const merged = { limit: 20, page: 1, ...filters };
  const raw = await fetchJson<RawServiceListResponse>(buildServicesUrl(merged), 30);
  if (!raw || !raw.items) {
    return { items: [], total: 0, page: merged.page ?? 1, limit: merged.limit ?? 20, hasMore: false };
  }

  const companyIds = Array.from(new Set(raw.items.map((r) => r.companyId).filter(Boolean)));
  const [categories, companyMap] = await Promise.all([
    getAllCategories('en'),
    fetchCompaniesById(companyIds),
  ]);
  const categoryMap = new Map(categories.map((c) => [c.id, categoryToFeatured(c)]));

  const items: ServiceListItem[] = raw.items.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    is_price_negotiable: !!row.isPriceNegotiable,
    status: 'active',
    city: row.city,
    country: row.country,
    average_rating: row.averageRating ?? 0,
    review_count: row.reviewCount ?? 0,
    cover_image_url: row.imageUrl,
    company: companyMap.get(row.companyId) ?? fallbackCompany(row.companyId),
    category: categoryMap.get(row.categoryId) ?? FALLBACK_CATEGORY,
  }));

  const page = raw.page ?? merged.page ?? 1;
  const limit = raw.limit ?? merged.limit ?? 20;
  const total = raw.total ?? items.length;
  return { items, total, page, limit, hasMore: page * limit < total };
}

export async function getServiceById(id: string): Promise<ServiceDetail | null> {
  const raw = await fetchJson<RawServiceDetail>(`${API}/services/${id}`, 60);
  return raw ? mapRawServiceDetail(raw) : null;
}

import type { CompanyPublic, Review, ServiceListItem } from '@/types';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

async function fetchJson<T>(url: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) return null;
    const body = await res.json();
    if (!body.success) return null;
    return body.data as T;
  } catch {
    return null;
  }
}

export async function getCompanyProfile(id: string): Promise<CompanyPublic | null> {
  return fetchJson<CompanyPublic>(`${API}/companies/${id}/profile`, 60);
}

export async function getCompanyServices(id: string): Promise<ServiceListItem[]> {
  const data = await fetchJson<ServiceListItem[]>(`${API}/services?company_id=${id}&status=active`, 60);
  return data ?? [];
}

export async function getCompanyReviews(id: string): Promise<Review[]> {
  const data = await fetchJson<Review[]>(`${API}/reviews/companies/${id}`, 60);
  return data ?? [];
}

export async function getServiceReviews(serviceId: string): Promise<Review[]> {
  const data = await fetchJson<Review[]>(`${API}/reviews/services/${serviceId}`, 60);
  return data ?? [];
}

interface CompanyListItem {
  id: string;
  name: string;
  logo_url: string | null;
  city: string;
  country: string;
  average_rating: number;
  review_count: number;
  is_certified: boolean;
  category?: string;
  description?: string;
}

interface CompanyListResponse {
  items?: CompanyListItem[];
  data?: CompanyListItem[];
  total?: number;
}

export async function getCompanies(params?: {
  q?: string;
  city?: string;
  category?: string;
  certified?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
}): Promise<{ items: CompanyListItem[]; total: number; hasMore: boolean }> {
  const sp = new URLSearchParams();
  if (params?.q) sp.set('q', params.q);
  if (params?.city) sp.set('city', params.city);
  if (params?.category) sp.set('category', params.category);
  if (params?.certified) sp.set('certified', 'true');
  if (params?.sort) sp.set('sort', params.sort);
  sp.set('page', String(params?.page ?? 1));
  sp.set('limit', String(params?.limit ?? 20));

  const raw = await fetchJson<CompanyListResponse | CompanyListItem[]>(`${API}/companies?${sp.toString()}`, 60);
  if (!raw) return { items: [], total: 0, hasMore: false };
  if (Array.isArray(raw)) return { items: raw, total: raw.length, hasMore: false };
  const items = raw.items ?? raw.data ?? [];
  const total = raw.total ?? items.length;
  const limit = params?.limit ?? 20;
  return { items, total, hasMore: items.length === limit };
}

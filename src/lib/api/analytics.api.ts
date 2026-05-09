import type { PublicStats, FeaturedService, Category, Testimonial } from '@/types';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

async function fetchJson<T>(url: string, revalidate: number): Promise<T | null> {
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

// Raw shape returned by GET /api/v1/categories
interface RawCategory {
  id: string;
  nameEn: string;
  nameDe: string;
  iconUrl: string | null;
  isActive: boolean;
  service_count?: number;
}

export async function getPublicStats(): Promise<PublicStats | null> {
  return fetchJson<PublicStats>(`${API}/analytics/public/stats`, 3600);
}

export async function getFeaturedServices(): Promise<FeaturedService[]> {
  const data = await fetchJson<FeaturedService[]>(`${API}/analytics/public/featured-services`, 60);
  return data ?? [];
}

export async function getCategories(locale = 'de'): Promise<Category[]> {
  const raw = await fetchJson<RawCategory[]>(`${API}/categories`, 3600);
  if (!raw) return [];
  return raw
    .filter((c) => c.isActive)
    .map((c) => ({
      id: c.id,
      name: locale === 'en' ? c.nameEn : c.nameDe,
      slug: c.nameEn.toLowerCase().replace(/\s+/g, '-'),
      icon_url: c.iconUrl,
      service_count: c.service_count,
    }));
}

export async function getTopReviews(): Promise<Testimonial[]> {
  const data = await fetchJson<Testimonial[]>(`${API}/reviews?sort=rating&limit=8`, 3600);
  return data ?? [];
}

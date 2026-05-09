import type { Category } from '@/types';

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

interface RawCategory {
  id: string;
  nameEn: string;
  nameDe: string;
  iconUrl: string | null;
  isActive: boolean;
  service_count?: number;
}

async function fetchRaw(): Promise<RawCategory[] | null> {
  try {
    const res = await fetch(`${API}/categories`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const body = await res.json();
    if (!body.success) return null;
    return body.data as RawCategory[];
  } catch {
    return null;
  }
}

function mapCategory(c: RawCategory, locale: string): Category {
  return {
    id: c.id,
    name: locale === 'en' ? c.nameEn : c.nameDe,
    slug: c.nameEn.toLowerCase().replace(/\s+/g, '-'),
    icon_url: c.iconUrl,
    service_count: c.service_count,
  };
}

export async function getAllCategories(locale = 'de'): Promise<Category[]> {
  const raw = await fetchRaw();
  if (!raw) return [];
  return raw.filter((c) => c.isActive).map((c) => mapCategory(c, locale));
}

export async function getCategoryBySlug(slug: string, locale = 'de'): Promise<Category | null> {
  const all = await getAllCategories(locale);
  return all.find((c) => c.slug === slug) ?? null;
}

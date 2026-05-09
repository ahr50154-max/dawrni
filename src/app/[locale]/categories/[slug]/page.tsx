import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { getAllCategories, getCategoryBySlug } from '@/lib/api/categories.api';
import { getServices } from '@/lib/api/services.api';
import { FilterSidebar } from '@/components/discovery/FilterSidebar';
import { ServicesGrid } from '@/components/discovery/ServicesGrid';
import type { ServiceFilters } from '@/types';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function parseFilters(sp: Record<string, string | string[] | undefined>): ServiceFilters {
  const s = (k: string) => (typeof sp[k] === 'string' ? (sp[k] as string) : undefined);
  const n = (k: string) => { const v = s(k); return v != null ? Number(v) : undefined; };
  return {
    q: s('q'),
    city: s('city'),
    category_id: s('category_id'),
    min_price: n('min_price'),
    max_price: n('max_price'),
    min_rating: n('min_rating'),
    sort: s('sort') as ServiceFilters['sort'],
    page: n('page') ?? 1,
    limit: 20,
    lat: n('lat'),
    lng: n('lng'),
    radius: n('radius'),
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'discovery' });
  const cat = await getCategoryBySlug(slug, locale);
  const name = cat?.name ?? slug;

  return {
    title: `${name} — ${t('servicesTitle')} | Dawrni`,
    description: t('categoryServicesDescription', { name }),
  };
}

export default async function CategorySlugPage({ params, searchParams }: PageProps) {
  const { locale, slug } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: 'discovery' });

  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug, locale),
    getAllCategories(locale),
  ]);

  const filters = parseFilters(sp);
  if (!filters.category_id && category) {
    filters.category_id = category.id;
  }

  const servicesData = await getServices(filters);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Category hero */}
      <div className="py-10" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="max-w-screen-xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Home</Link>
            <span style={{ color: 'var(--divider)' }}>/</span>
            <Link href="/categories" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
              {t('categoriesTitle')}
            </Link>
            <span style={{ color: 'var(--divider)' }}>/</span>
            <span style={{ color: 'var(--text-primary)' }}>{category?.name ?? slug}</span>
          </nav>

          <div className="flex items-center gap-5">
            {category?.icon_url ? (
              <Image
                src={category.icon_url}
                alt={category.name}
                width={72}
                height={72}
                className="rounded-2xl object-cover"
              />
            ) : (
              <div
                className="rounded-2xl flex items-center justify-center text-3xl font-bold"
                style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--accent-orange)', width: 72, height: 72 }}
              >
                {(category?.name ?? slug)[0]}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                {category?.name ?? slug}
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t('servicesCount', { count: servicesData.total })}
              </p>
            </div>
          </div>

          {/* Category chips */}
          <div className="mt-6 flex gap-2 flex-wrap">
            {categories.slice(0, 10).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
                style={
                  cat.slug === slug
                    ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
                    : { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }
                }
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-72 shrink-0">
            <div
              className="sticky top-24 rounded-xl p-5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <FilterSidebar categories={categories} initialFilters={filters} inline />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <ServicesGrid initialData={servicesData} categories={categories} />
          </main>
        </div>
      </div>
    </div>
  );
}

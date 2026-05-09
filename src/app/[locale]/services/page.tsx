import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { SlidersHorizontal } from 'lucide-react';
import { getServices } from '@/lib/api/services.api';
import { getAllCategories } from '@/lib/api/categories.api';
import { FilterSidebar } from '@/components/discovery/FilterSidebar';
import { MobileFilterSheet } from '@/components/discovery/MobileFilterSheet';
import { ServicesGrid } from '@/components/discovery/ServicesGrid';
import type { ServiceFilters } from '@/types';

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function parseFilters(sp: Record<string, string | string[] | undefined>): ServiceFilters {
  const s = (k: string) => (typeof sp[k] === 'string' ? (sp[k] as string) : undefined);
  const n = (k: string) => { const v = s(k); return v != null ? Number(v) : undefined; };
  return {
    q: s('q'),
    city: s('city'),
    country: s('country'),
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

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: 'discovery' });
  const q = typeof sp.q === 'string' ? sp.q : undefined;
  const city = typeof sp.city === 'string' ? sp.city : undefined;

  const titleParts = [t('servicesTitle')];
  if (q) titleParts.push(`"${q}"`);
  if (city) titleParts.push(city);
  titleParts.push('Dawrni');

  return {
    title: titleParts.join(' — '),
    description: t('servicesDescription'),
    alternates: { canonical: '/services' },
  };
}

export default async function ServicesPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: 'discovery' });
  const filters = parseFilters(sp);

  const [servicesData, categories] = await Promise.all([
    getServices(filters),
    getAllCategories(locale),
  ]);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <section className="px-4 py-7 md:py-9">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex gap-6 xl:gap-8">
            <aside className="hidden w-[310px] shrink-0 lg:block">
              <div
                className="sticky top-24 rounded-lg border p-5"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
              >
                <FilterSidebar
                  categories={categories}
                  initialFilters={filters}
                  inline
                />
              </div>
            </aside>

          {/* Results area */}
            <main className="flex-1 min-w-0">
              <ServicesGrid
                initialData={servicesData}
                categories={categories}
                mobileFilter={
                  <MobileFilterSheet
                    categories={categories}
                    initialFilters={filters}
                    trigger={
                      <button
                        className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold lg:hidden"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--divider)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <SlidersHorizontal size={16} aria-hidden="true" />
                        {t('filters')}
                      </button>
                    }
                  />
                }
              />
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { getAllCategories } from '@/lib/api/categories.api';

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'discovery' });
  return {
    title: `${t('categoriesTitle')} — Dawrni`,
    description: t('categoriesDescription'),
  };
}

export default async function CategoriesPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'discovery' });
  const categories = await getAllCategories(locale);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-screen-xl mx-auto px-4 py-12">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {t('browseByCategory')}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t('categoriesDescription')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col items-center gap-3 p-4 rounded-2xl transition-all hover:scale-105"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div
                className="w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-surface-alt)' }}
              >
                {cat.icon_url ? (
                  <Image src={cat.icon_url} alt={cat.name} width={64} height={64} className="object-cover w-full h-full" />
                ) : (
                  <span className="text-2xl font-bold" style={{ color: 'var(--accent-orange)' }}>
                    {cat.name[0]}
                  </span>
                )}
              </div>
              <span className="text-sm font-medium text-center" style={{ color: 'var(--text-primary)' }}>
                {cat.name}
              </span>
              {cat.service_count != null && (
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {t('servicesCount', { count: cat.service_count })}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

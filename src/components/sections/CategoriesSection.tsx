import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { CategoryChip } from '@/components/common/CategoryChip';
import { EmptyState } from '@/components/common/EmptyState';
import type { Category } from '@/types';

interface CategoriesSectionProps {
  categories: Category[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  const t = useTranslations('landing.categories');

  return (
    <section className="py-20 px-4" aria-labelledby="categories-heading">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2
            id="categories-heading"
            className="text-2xl lg:text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('heading')}
          </h2>
          <Link
            href="/categories"
            className="text-sm font-medium transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--accent-orange)', outlineColor: 'var(--accent-orange)' }}
          >
            {t('viewAll')}
          </Link>
        </div>

        {categories.length === 0 ? (
          <EmptyState />
        ) : (
          /* Mobile: horizontal scroll; Desktop: 6-col grid */
          <div className="flex gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <div key={cat.id} className="shrink-0 lg:shrink">
                <CategoryChip
                  id={cat.id}
                  name={cat.name}
                  slug={cat.slug}
                  icon_url={cat.icon_url}
                  size="lg"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

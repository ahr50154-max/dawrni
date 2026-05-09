'use client';

import { X } from 'lucide-react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { Category } from '@/types';

interface ActiveFilterChipsProps {
  categories: Category[];
}

export function ActiveFilterChips({ categories }: ActiveFilterChipsProps) {
  const t = useTranslations('discovery');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const chips: { key: string; label: string }[] = [];

  const q = searchParams.get('q');
  if (q) chips.push({ key: 'q', label: `"${q}"` });

  const city = searchParams.get('city');
  if (city) chips.push({ key: 'city', label: city });

  const catId = searchParams.get('category_id');
  if (catId) {
    const cat = categories.find((c) => c.id === catId);
    if (cat) chips.push({ key: 'category_id', label: cat.name });
  }

  const minPrice = searchParams.get('min_price');
  const maxPrice = searchParams.get('max_price');
  if (minPrice || maxPrice) {
    chips.push({ key: 'price', label: `€${minPrice ?? 0} – €${maxPrice ?? '∞'}` });
  }

  const minRating = searchParams.get('min_rating');
  if (minRating) chips.push({ key: 'min_rating', label: `${minRating}★+` });

  const sort = searchParams.get('sort');
  if (sort && sort !== 'relevance') chips.push({ key: 'sort', label: t(`sort_${sort}`) });

  if (chips.length === 0) return null;

  const remove = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (key === 'price') {
      params.delete('min_price');
      params.delete('max_price');
    } else {
      params.delete(key);
    }
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  const removeAll = () => router.push(pathname);

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
          style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
        >
          {chip.label}
          <button
            onClick={() => remove(chip.key)}
            aria-label={t('removeFilter', { filter: chip.label })}
            className="hover:opacity-70"
          >
            <X size={12} />
          </button>
        </span>
      ))}
      <button
        onClick={removeAll}
        className="text-xs underline transition-opacity hover:opacity-70"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('clearAll')}
      </button>
    </div>
  );
}

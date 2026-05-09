'use client';

import { useState, useCallback, useTransition } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { LayoutGrid, List, SearchX } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ServiceCard } from '@/components/common/ServiceCard';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { EmptyState } from '@/components/common/EmptyState';
import { ActiveFilterChips } from './ActiveFilterChips';
import type { ServiceListItem, Category, ServiceListResponse } from '@/types';

interface ServicesGridProps {
  initialData: ServiceListResponse;
  categories: Category[];
  mobileFilter?: React.ReactNode;
}

function uniqueServices(items: ServiceListItem[]): ServiceListItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (!item.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function ServicesGrid({ initialData, categories, mobileFilter }: ServicesGridProps) {
  const t = useTranslations('discovery');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [services, setServices] = useState<ServiceListItem[]>(() => uniqueServices(initialData.items));
  const [total, setTotal] = useState(initialData.total);
  const [hasMore, setHasMore] = useState(initialData.hasMore);
  const [page, setPage] = useState(initialData.page);
  const [loadingMore, setLoadingMore] = useState(false);
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }, []);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(nextPage));
    params.set('limit', '20');
    try {
      const res = await fetch(`/api/services-proxy?${params.toString()}`);
      if (res.ok) {
        const body = await res.json();
        if (body.items) {
          setServices((prev) => uniqueServices([...prev, ...body.items]));
          setTotal(body.total);
          setHasMore(body.hasMore);
          setPage(nextPage);
        }
      }
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 md:p-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
      >
        <div className="flex min-w-0 items-center gap-3">
          {mobileFilter}
          <span
            className="rounded-full px-3 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }}
          >
            {t('resultCount', { count: total })}
          </span>
        </div>

        {/* View toggle */}
        <div
          className="flex gap-1 rounded-lg border p-1"
          style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--divider)' }}
        >
          <button
            onClick={() => setGridView('grid')}
            aria-label={t('gridView')}
            className="flex h-9 w-9 items-center justify-center rounded-md transition-colors"
            style={gridView === 'grid'
              ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
              : { backgroundColor: 'transparent', color: 'var(--text-secondary)' }}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            onClick={() => setGridView('list')}
            aria-label={t('listView')}
            className="flex h-9 w-9 items-center justify-center rounded-md transition-colors"
            style={gridView === 'list'
              ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
              : { backgroundColor: 'transparent', color: 'var(--text-secondary)' }}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Active filter chips */}
      <ActiveFilterChips categories={categories} />

      {/* Grid / List */}
      {services.length === 0 ? (
        <div
          className="rounded-lg border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
        >
          <EmptyState
            title={t('noResultsTitle')}
            body={t('noResultsBody')}
            illustration={
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
              >
                <SearchX size={28} aria-hidden="true" />
              </div>
            }
            cta={{ label: t('clearAll'), onClick: () => startTransition(() => router.push(pathname)) }}
          />
        </div>
      ) : (
        <div
          className={
            gridView === 'grid'
              ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'
              : 'flex flex-col gap-4'
          }
        >
          {services.map((service, index) => (
            <ServiceCard
              key={`${service.id}-${index}`}
              service={service}
              isFavorited={favorites.has(service.id)}
              onFavoriteToggle={toggleFavorite}
            />
          ))}
          {loadingMore && Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={`loading-${i}`} />)}
        </div>
      )}

      {/* Load more */}
      {hasMore && !loadingMore && (
        <div className="flex justify-center pt-4">
          <button
            onClick={loadMore}
            className="px-6 py-2.5 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
          >
            {t('loadMore')}
          </button>
        </div>
      )}
    </div>
  );
}

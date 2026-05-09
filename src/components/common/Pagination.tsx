'use client';

import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface PaginationProps {
  variant: 'numbered' | 'load-more';
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onLoadMore?: () => void;
  isLoading?: boolean;
}

export function Pagination({ variant, currentPage = 1, totalPages = 1, onPageChange, onLoadMore, isLoading }: PaginationProps) {
  const t = useTranslations('pagination');

  if (variant === 'load-more') {
    return (
      <div className="flex justify-center pt-4">
        <button
          onClick={onLoadMore}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
          style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {t('loadMore')}
        </button>
      </div>
    );
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button
        onClick={() => onPageChange?.(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label={t('previous')}
        className="p-2 rounded-lg transition-colors disabled:opacity-40 hover:opacity-70"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange?.(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className="w-9 h-9 rounded-lg text-sm font-medium transition-colors"
          style={
            page === currentPage
              ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
              : { color: 'var(--text-secondary)' }
          }
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange?.(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label={t('next')}
        className="p-2 rounded-lg transition-colors disabled:opacity-40 hover:opacity-70"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}

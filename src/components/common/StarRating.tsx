'use client';

import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { StarRatingProps } from '@/types';

const SIZE_MAP = { sm: 14, md: 16, lg: 20 } as const;

export function StarRating({ value, size = 'md', interactive = false, onChange }: StarRatingProps) {
  const t = useTranslations('starRating');
  const px = SIZE_MAP[size];

  return (
    <div
      className="flex items-center gap-0.5"
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={t('rateLabel', { value: Math.round(value * 10) / 10 })}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.round(value);
        return interactive ? (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={i < Math.round(value)}
            aria-label={`${i + 1} ${i === 0 ? t('star') : t('stars')}`}
            onClick={() => onChange?.(i + 1)}
            className="transition-transform hover:scale-110"
          >
            <Star
              size={px}
              fill={filled ? 'var(--accent-orange)' : 'none'}
              style={{ color: filled ? 'var(--accent-orange)' : 'var(--divider)' }}
            />
          </button>
        ) : (
          <Star
            key={i}
            size={px}
            fill={filled ? 'var(--accent-orange)' : 'none'}
            style={{ color: filled ? 'var(--accent-orange)' : 'var(--divider)' }}
          />
        );
      })}
    </div>
  );
}

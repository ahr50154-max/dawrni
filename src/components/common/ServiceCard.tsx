'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { StarRating } from './StarRating';
import { StatusBadge } from './StatusBadge';
import { formatCurrency } from '@/lib/utils/format-currency';
import type { ServiceCardProps } from '@/types';

export function ServiceCard({ service, isFavorited, onFavoriteToggle }: ServiceCardProps) {
  const t = useTranslations('serviceCard');
  const categoryName = service.category?.name ?? '';
  const company = service.company;

  return (
    <article
      className="relative flex flex-col overflow-hidden rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }}
    >
      {/* Bookmark button — outside the Link to stay valid HTML */}
      <motion.button
        className="absolute top-2 right-2 z-10 p-2 rounded-full"
        style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
        onClick={() => onFavoriteToggle(service.id)}
        aria-label={isFavorited ? t('bookmarkRemove') : t('bookmarkAdd')}
        aria-pressed={isFavorited}
        whileTap={{ scale: 0.9 }}
        animate={isFavorited ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.22 }}
        initial={false}
      >
        <Bookmark
          size={18}
          className="transition-colors duration-200"
          style={{ color: isFavorited ? 'var(--accent-orange)' : 'white' }}
          fill={isFavorited ? 'var(--accent-orange)' : 'none'}
        />
      </motion.button>

      {/* Entire card is a link to the detail page */}
      <Link
        href={`/services/${service.id}`}
        className="flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded-xl"
        style={{ outlineColor: 'var(--accent-orange)' }}
      >
        {/* Cover image */}
        <div className="relative aspect-video w-full overflow-hidden">
          {service.cover_image_url ? (
            <Image
              src={service.cover_image_url}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          ) : (
            <div className="w-full h-full" style={{ backgroundColor: 'var(--bg-surface-alt)' }} />
          )}
          {/* Category pill */}
          {categoryName && (
            <span
              className="absolute top-2 left-2 text-xs px-2 py-1 rounded-full font-medium"
              style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
            >
              {categoryName}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 p-4 flex-1">
          {/* Title */}
          <h3
            className="font-semibold text-base line-clamp-2 leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {service.title}
          </h3>

          {/* Company row */}
          {company && (
            <div className="flex items-center gap-2">
              {company.logo_url && (
                <Image
                  src={company.logo_url}
                  alt={company.name || service.title}
                  width={20}
                  height={20}
                  className="rounded-full object-cover"
                  style={{ width: '20px', height: '20px' }}
                />
              )}
              <span className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                {company.name || service.title}
              </span>
              {company.is_certified && <StatusBadge variant="certified" />}
            </div>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <StarRating value={service.average_rating} size="sm" />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t('reviews', { count: service.review_count })}
            </span>
          </div>

          {/* Price */}
          <p className="text-sm font-semibold mt-auto" style={{ color: 'var(--accent-orange)' }}>
            {service.is_price_negotiable
              ? t('negotiable')
              : formatCurrency(service.price)}
          </p>
        </div>
      </Link>
    </article>
  );
}

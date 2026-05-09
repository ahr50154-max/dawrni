'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { StarRating } from '@/components/common/StarRating';
import { StatusBadge } from '@/components/common/StatusBadge';
import { formatDate } from '@/lib/utils/format-date';
import type { ServiceDetail, Review } from '@/types';

interface Props {
  service: ServiceDetail;
  heroImages: Array<{ url: string; alt: string }>;
  reviews: Review[];
}

export function ServiceDetailClient({ service, heroImages, reviews }: Props) {
  const t = useTranslations('serviceDetail');
  const [imgIndex, setImgIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const desc = service.description ?? '';
  const TRUNCATE = 300;
  const isLong = desc.length > TRUNCATE;

  const prev = () => setImgIndex((i) => (i - 1 + heroImages.length) % heroImages.length);
  const next = () => setImgIndex((i) => (i + 1) % heroImages.length);

  const topReviews = reviews.slice(0, 3);
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / totalReviews
    : 0;

  // Rating distribution
  const dist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="flex flex-col gap-6">
      {/* Hero image carousel */}
      {heroImages.length > 0 && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
          <Image
            src={heroImages[imgIndex].url}
            alt={heroImages[imgIndex].alt}
            fill
            className="object-cover cursor-pointer"
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            onClick={() => setLightboxOpen(true)}
          />
          {heroImages.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label={t('breadcrumbHome')}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: 'white' }}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                aria-label={t('breadcrumbServices')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: 'white' }}
              >
                <ChevronRight size={20} />
              </button>
              {/* Thumbnails */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className="w-2 h-2 rounded-full transition-all"
                    style={{ backgroundColor: i === imgIndex ? 'var(--accent-orange)' : 'rgba(255,255,255,0.6)' }}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Thumbnail strip */}
      {heroImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {heroImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setImgIndex(i)}
              className="shrink-0 w-16 h-12 rounded-lg overflow-hidden"
              style={{ outline: i === imgIndex ? '2px solid var(--accent-orange)' : 'none' }}
            >
              <Image
                src={img.url}
                alt={img.alt || service.title}
                width={64}
                height={48}
                className="h-12 w-16 object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Company info */}
      <Link
        href={`/companies/${service.company.id}`}
        className="flex items-center gap-3 p-4 rounded-xl transition-opacity hover:opacity-80"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        {service.company.logo_url ? (
          <Image
            src={service.company.logo_url}
            alt={service.company.name}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
        ) : (
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
            style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--accent-orange)' }}
          >
            {service.company.name?.[0] ?? '?'}
          </div>
        )}
        <div className="flex-1">
          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {service.company.name}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {t('viewCompany')}
          </p>
        </div>
        {service.company.is_certified && <StatusBadge variant="certified" />}
      </Link>

      {/* About */}
      <div className="rounded-xl p-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <h2 className="font-semibold text-base mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('about')}
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {isLong && !expanded ? `${desc.slice(0, TRUNCATE)}…` : desc}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 text-sm font-medium"
            style={{ color: 'var(--accent-orange)' }}
          >
            {expanded ? t('showLess') : t('showMore')}
          </button>
        )}
      </div>

      {/* Working hours */}
      {service.working_hours && (
        <div className="rounded-xl p-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <h2 className="font-semibold text-base mb-3" style={{ color: 'var(--text-primary)' }}>
            {t('workingHours')}
          </h2>
          <div className="flex flex-col gap-2">
            {(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const).map((day) => {
              const hours = service.working_hours?.[day];
              return (
                <div key={day} className="flex items-center justify-between text-sm">
                  <span className="capitalize" style={{ color: 'var(--text-secondary)' }}>
                    {t(day)}
                  </span>
                  <span style={{ color: hours ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {hours ? `${hours.from} – ${hours.to}` : t('closed')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Reviews */}
      <div className="rounded-xl p-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <h2 className="font-semibold text-base mb-4" style={{ color: 'var(--text-primary)' }}>
          {t('reviews')}
        </h2>

        {totalReviews > 0 ? (
          <>
            {/* Rating breakdown */}
            <div className="flex items-center gap-6 mb-5">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {avgRating.toFixed(1)}
                </span>
                <StarRating value={avgRating} size="sm" />
                <span className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {totalReviews} reviews
                </span>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                {dist.map(({ star, count }) => (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs w-4 text-right" style={{ color: 'var(--text-secondary)' }}>{star}</span>
                    <Star size={10} style={{ color: 'var(--accent-orange)' }} fill="var(--accent-orange)" />
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: totalReviews > 0 ? `${(count / totalReviews) * 100}%` : '0%',
                          backgroundColor: 'var(--accent-orange)',
                        }}
                      />
                    </div>
                    <span className="text-xs w-4" style={{ color: 'var(--text-secondary)' }}>{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top reviews */}
            <div className="flex flex-col gap-4">
              {topReviews.map((review) => (
                <div key={review.id} className="border-t pt-4" style={{ borderColor: 'var(--divider)' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {review.reviewer_name}
                    </span>
                    <StarRating value={review.rating} size="sm" />
                    <span className="text-xs ml-auto" style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(review.created_at)}
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('noReviews')}</p>
        )}
      </div>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { StarRating } from './StarRating';
import { StatusBadge } from './StatusBadge';
import type { CompanyCardProps } from '@/types';

export function CompanyCard({ company }: CompanyCardProps) {
  const t = useTranslations('companyCard');

  return (
    <article
      className="flex flex-col items-center text-center gap-3 p-5 rounded-xl"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      {/* Logo */}
      <div
        className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0"
        style={{ backgroundColor: 'var(--bg-surface-alt)' }}
      >
        {company.logo_url ? (
          <Image
            src={company.logo_url}
            alt={company.name}
            width={64}
            height={64}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="w-full h-full" />
        )}
      </div>

      {/* Name + certified */}
      <div className="flex flex-col items-center gap-1">
        <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
          {company.name}
        </h3>
        {company.is_certified && <StatusBadge variant="certified" />}
      </div>

      {/* City + category */}
      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
        {company.city} · {company.category}
      </p>

      {/* Rating */}
      <div className="flex items-center gap-1.5">
        <StarRating value={company.average_rating} size="sm" />
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {t('reviews', { count: company.review_count })}
        </span>
      </div>

      {/* CTA */}
      <Link
        href={`/companies/${company.id}`}
        className="mt-1 text-sm font-medium px-4 py-2 rounded-lg text-white w-full text-center transition-opacity hover:opacity-90"
        style={{ backgroundColor: 'var(--accent-orange)' }}
      >
        {t('viewProfile')}
      </Link>
    </article>
  );
}

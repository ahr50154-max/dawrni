import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { getCompanies } from '@/lib/api/companies.api';
import { StarRating } from '@/components/common/StarRating';
import { StatusBadge } from '@/components/common/StatusBadge';
import { EmptyState } from '@/components/common/EmptyState';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'companyProfile' });
  return {
    title: `${t('companiesTitle')} — Dawrni`,
    description: t('companiesDescription'),
  };
}

export default async function CompaniesPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: 'companyProfile' });

  const q = typeof sp.q === 'string' ? sp.q : undefined;
  const city = typeof sp.city === 'string' ? sp.city : undefined;
  const sort = typeof sp.sort === 'string' ? sp.sort : undefined;

  const { items: companies, total } = await getCompanies({ q, city, sort, limit: 24 });

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-screen-xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {t('companiesTitle')}
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            {t('companiesDescription')}
          </p>
        </div>

        {companies.length === 0 ? (
          <EmptyState title={t('companiesTitle')} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {companies.map((company) => (
              <Link
                key={company.id}
                href={`/companies/${company.id}`}
                className="flex flex-col rounded-xl overflow-hidden transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                {/* Logo / header */}
                <div
                  className="h-24 flex items-center justify-center"
                  style={{ backgroundColor: 'var(--bg-surface-alt)' }}
                >
                  {company.logo_url ? (
                    <Image
                      src={company.logo_url}
                      alt={company.name}
                      width={72}
                      height={72}
                      className="rounded-xl object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold" style={{ color: 'var(--accent-orange)' }}>
                      {company.name[0]}
                    </span>
                  )}
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm truncate flex-1" style={{ color: 'var(--text-primary)' }}>
                      {company.name}
                    </h3>
                    {company.is_certified && <StatusBadge variant="certified" />}
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{company.city}</p>
                  {company.review_count > 0 && (
                    <div className="flex items-center gap-1.5">
                      <StarRating value={company.average_rating} size="sm" />
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        ({company.review_count})
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { MapPin, Star, Phone, Share2 } from 'lucide-react';
import { getServiceById } from '@/lib/api/services.api';
import { getServiceReviews } from '@/lib/api/companies.api';
import { StarRating } from '@/components/common/StarRating';
import { formatCurrency } from '@/lib/utils/format-currency';
import { ServiceDetailClient } from '@/components/detail/ServiceDetailClient';
import { BookNowButton } from '@/components/booking/BookNowButton';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) return { title: 'Service — Dawrni' };

  return {
    title: `${service.title} — ${service.company.name} | Dawrni`,
    description: service.description?.slice(0, 160),
    openGraph: {
      title: `${service.title} by ${service.company.name}`,
      description: service.description?.slice(0, 160),
      images: service.cover_image_url ? [service.cover_image_url] : [],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const [service, reviews, t] = await Promise.all([
    getServiceById(id),
    getServiceReviews(id),
    getTranslations({ locale, namespace: 'serviceDetail' }),
  ]);

  if (!service) notFound();

  const heroImages = [
    ...(service.cover_image_url ? [{ url: service.cover_image_url, alt: service.title }] : []),
    ...(service.images ?? []).map((img) => ({ url: img.url, alt: service.title })),
  ];

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : service.average_rating;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
            {t('breadcrumbHome')}
          </Link>
          <span style={{ color: 'var(--divider)' }}>/</span>
          <Link href="/services" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
            {t('breadcrumbServices')}
          </Link>
          <span style={{ color: 'var(--divider)' }}>/</span>
          <span className="truncate max-w-xs" style={{ color: 'var(--text-primary)' }}>{service.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Left column ── */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            {/* Title + meta */}
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {service.title}
              </h1>
              <div className="flex flex-wrap gap-3 items-center">
                <span
                  className="text-xs px-2 py-1 rounded-full"
                  style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
                >
                  {service.category.name}
                </span>
                <span className="flex items-center gap-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <MapPin size={13} /> {service.city}
                </span>
                <div className="flex items-center gap-1.5">
                  <StarRating value={avgRating} size="sm" />
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    ({service.review_count})
                  </span>
                </div>
              </div>
            </div>

            {/* Image gallery + company + about + hours + reviews */}
            <ServiceDetailClient service={service} heroImages={heroImages} reviews={reviews} />
          </div>

          {/* ── Right sticky panel ── */}
          <aside className="lg:w-80 shrink-0">
            <div
              className="sticky top-24 rounded-xl p-5 flex flex-col gap-4"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div>
                <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>{t('price')}</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--accent-orange)' }}>
                  {service.is_price_negotiable
                    ? t('negotiable')
                    : formatCurrency(service.price)}
                </p>
              </div>

              <BookNowButton
                service={{
                  id: service.id,
                  title: service.title,
                  company: { name: service.company.name, logo_url: service.company.logo_url ?? null },
                }}
                className="flex items-center justify-center rounded-full text-white font-semibold text-base transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent-orange)', height: 52 }}
              />

              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <Phone size={14} />
                <span>{t('phoneHidden')}</span>
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm"
                  style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }}
                >
                  <Share2 size={14} /> {t('share')}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile sticky bottom bar */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 border-t flex gap-3 lg:hidden z-30"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
      >
        <BookNowButton
          service={{
            id: service.id,
            title: service.title,
            company: { name: service.company.name, logo_url: service.company.logo_url ?? null },
          }}
          className="flex-1 flex items-center justify-center rounded-full text-white font-semibold"
          style={{ backgroundColor: 'var(--accent-orange)', height: 52 }}
        />
      </div>
    </div>
  );
}

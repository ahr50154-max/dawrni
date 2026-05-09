'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { MapPin, Phone, MessageCircle, Star, Clock, Briefcase, Award } from 'lucide-react';
import { StarRating } from '@/components/common/StarRating';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ServiceCard } from '@/components/common/ServiceCard';
import { formatDate } from '@/lib/utils/format-date';
import type { CompanyPublic, Review, ServiceListItem } from '@/types';

type Tab = 'overview' | 'services' | 'reviews' | 'portfolio';

interface Props {
  company: CompanyPublic;
  services: ServiceListItem[];
  reviews: Review[];
  initialTab: Tab;
  t: Record<string, string>;
}

export function CompanyProfileClient({ company, services, reviews, initialTab, t }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: t.overview },
    { key: 'services', label: t.services },
    { key: 'reviews', label: t.reviews },
    { key: 'portfolio', label: t.portfolio },
  ];

  const switchTab = (key: Tab) => {
    setTab(key);
    router.replace(`${pathname}?tab=${key}`, { scroll: false });
  };

  const avgRating = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : company.average_rating;

  const dist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* ── Cover hero ── */}
      <div className="relative" style={{ height: 280 }}>
        {company.cover_url ? (
          <Image
            src={company.cover_url}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #f58220 0%, #ff6725 100%)' }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)' }}
        />
      </div>

      {/* ── Company header ── */}
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="relative -mt-20 mb-6 flex flex-col sm:flex-row items-start sm:items-end gap-5">
          {/* Logo */}
          <div
            className="rounded-2xl overflow-hidden shrink-0 shadow-lg"
            style={{
              outline: '4px solid var(--bg-primary)',
              width: 120,
              height: 120,
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {company.logo_url ? (
              <Image
                src={company.logo_url}
                alt={company.name || 'Company logo'}
                width={120}
                height={120}
                className="object-cover w-full h-full"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-4xl font-bold"
                style={{ color: 'var(--accent-orange)' }}
              >
                {company.name?.[0] ?? '?'}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pb-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1
                className="text-2xl sm:text-3xl font-bold truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {company.name}
              </h1>
              {company.is_certified && <StatusBadge variant="certified" />}
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <span
                className="flex items-center gap-1.5 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <MapPin size={14} /> {company.city}
              </span>
              {company.category && (
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
                >
                  {company.category}
                </span>
              )}
              {(avgRating > 0 || reviews.length > 0) && (
                <div className="flex items-center gap-1.5">
                  <StarRating value={avgRating} size="sm" />
                  <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {avgRating.toFixed(1)} ({reviews.length})
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Desktop action buttons */}
          <div className="hidden sm:flex items-center gap-3 pb-1">
            <Link
              href={`/auth/login?redirect=/companies/${company.id}`}
              className="inline-flex items-center justify-center px-6 rounded-full text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-orange)', height: 44 }}
            >
              {t.bookNow}
            </Link>
            <button
              className="inline-flex items-center justify-center rounded-full transition-colors"
              style={{
                width: 44,
                height: 44,
                backgroundColor: 'var(--bg-surface)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
              }}
              aria-label={t.chat}
            >
              <MessageCircle size={18} style={{ color: 'var(--text-primary)' }} />
            </button>
          </div>
        </div>

        {/* ── Stats bar ── */}
        <div
          className="grid grid-cols-3 gap-px rounded-xl overflow-hidden mb-6"
          style={{ backgroundColor: 'var(--divider)' }}
        >
          {[
            { icon: Briefcase, value: String(services.length), label: t.services },
            { icon: Star, value: avgRating > 0 ? avgRating.toFixed(1) : '—', label: t.reviews },
            { icon: Award, value: company.is_certified ? '✓' : '—', label: t.certified },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 py-4"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <Icon size={18} style={{ color: 'var(--accent-orange)' }} />
              <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                {value}
              </span>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Sticky tabs ── */}
        <div
          className="sticky top-16 z-20 flex border-b -mx-4 px-4"
          style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--divider)' }}
        >
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => switchTab(key)}
              className="px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors"
              style={
                tab === key
                  ? { color: 'var(--accent-orange)', borderColor: 'var(--accent-orange)' }
                  : { color: 'var(--text-secondary)', borderColor: 'transparent' }
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <div className="py-8">
          {/* ─ Overview ─ */}
          {tab === 'overview' && (
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1 flex flex-col gap-5">
                {/* About */}
                {company.description && (
                  <div
                    className="rounded-xl p-6"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--text-primary)' }}>
                      {t.about}
                    </h2>
                    <p
                      className="text-sm leading-relaxed whitespace-pre-line"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {company.description}
                    </p>
                  </div>
                )}

                {/* Working hours */}
                {company.working_hours && (
                  <div
                    className="rounded-xl p-6"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <h2 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <Clock size={18} style={{ color: 'var(--accent-orange)' }} />
                      {t.workingHours}
                    </h2>
                    <div className="flex flex-col gap-3">
                      {(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const).map((day) => {
                        const hours = company.working_hours?.[day];
                        return (
                          <div
                            key={day}
                            className="flex items-center justify-between text-sm py-2 border-b last:border-b-0"
                            style={{ borderColor: 'var(--divider)' }}
                          >
                            <span className="capitalize font-medium" style={{ color: 'var(--text-primary)' }}>
                              {day}
                            </span>
                            <span
                              className="text-sm"
                              style={{ color: hours ? 'var(--accent-orange)' : 'var(--text-secondary)' }}
                            >
                              {hours ? `${hours.from} – ${hours.to}` : '—'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Featured services preview */}
                {services.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                        {t.services}
                      </h2>
                      {services.length > 3 && (
                        <button
                          onClick={() => switchTab('services')}
                          className="text-sm font-medium transition-opacity hover:opacity-70"
                          style={{ color: 'var(--accent-orange)' }}
                        >
                          View all →
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {services.slice(0, 3).map((s) => (
                        <ServiceCard
                          key={s.id}
                          service={s}
                          isFavorited={favorites.has(s.id)}
                          onFavoriteToggle={(id) =>
                            setFavorites((prev) => {
                              const next = new Set(prev);
                              next.has(id) ? next.delete(id) : next.add(id);
                              return next;
                            })
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ─ Contact sidebar ─ */}
              <aside className="lg:w-80 shrink-0">
                <div
                  className="sticky top-32 rounded-xl p-5 flex flex-col gap-4"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    {t.contact}
                  </h3>

                  {company.phone && (
                    <a
                      href={`tel:${company.phone}`}
                      className="flex items-center gap-3 p-3 rounded-lg transition-colors"
                      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: 'var(--accent-orange-soft)' }}
                      >
                        <Phone size={16} style={{ color: 'var(--accent-orange)' }} />
                      </div>
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {company.phone}
                      </span>
                    </a>
                  )}

                  <Link
                    href={`/auth/login?redirect=/companies/${company.id}`}
                    className="flex items-center justify-center rounded-full text-white font-semibold text-sm transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent-orange)', height: 48 }}
                  >
                    {t.bookNow}
                  </Link>

                  <button
                    className="flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors"
                    style={{
                      height: 48,
                      border: '1.5px solid var(--divider)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'transparent',
                    }}
                  >
                    <MessageCircle size={16} />
                    {t.chat}
                  </button>
                </div>
              </aside>
            </div>
          )}

          {/* ─ Services ─ */}
          {tab === 'services' && (
            services.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((s) => (
                  <ServiceCard
                    key={s.id}
                    service={s}
                    isFavorited={favorites.has(s.id)}
                    onFavoriteToggle={(id) =>
                      setFavorites((prev) => {
                        const next = new Set(prev);
                        next.has(id) ? next.delete(id) : next.add(id);
                        return next;
                      })
                    }
                  />
                ))}
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center py-16 rounded-xl"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <Briefcase size={40} style={{ color: 'var(--text-secondary)', opacity: 0.4 }} />
                <p className="text-sm mt-3" style={{ color: 'var(--text-secondary)' }}>
                  {t.noServices}
                </p>
              </div>
            )
          )}

          {/* ─ Reviews ─ */}
          {tab === 'reviews' && (
            reviews.length > 0 ? (
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Rating summary */}
                <div
                  className="lg:w-72 shrink-0 rounded-xl p-6 flex flex-col items-center gap-3 self-start"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <span
                    className="text-5xl font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {avgRating.toFixed(1)}
                  </span>
                  <StarRating value={avgRating} size="md" />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {reviews.length} {t.reviews.toLowerCase()}
                  </span>
                  <div className="w-full flex flex-col gap-2 mt-2">
                    {dist.map(({ star, count }) => (
                      <div key={star} className="flex items-center gap-2">
                        <span
                          className="text-xs w-4 text-right"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {star}
                        </span>
                        <Star
                          size={10}
                          style={{ color: 'var(--accent-orange)' }}
                          fill="var(--accent-orange)"
                        />
                        <div
                          className="flex-1 h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: 'var(--bg-surface-alt)' }}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: reviews.length > 0 ? `${(count / reviews.length) * 100}%` : '0%',
                              backgroundColor: 'var(--accent-orange)',
                            }}
                          />
                        </div>
                        <span
                          className="text-xs w-4"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review list */}
                <div className="flex-1 flex flex-col gap-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-xl p-5"
                      style={{ backgroundColor: 'var(--bg-surface)' }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                          style={{
                            backgroundColor: 'var(--accent-orange-soft)',
                            color: 'var(--accent-orange)',
                          }}
                        >
                          {review.reviewer_name?.[0]?.toUpperCase() ?? '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span
                            className="font-semibold text-sm block"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {review.reviewer_name}
                          </span>
                          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                            {formatDate(review.created_at)}
                          </span>
                        </div>
                        <StarRating value={review.rating} size="sm" />
                      </div>
                      {review.comment && (
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center py-16 rounded-xl"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <Star size={40} style={{ color: 'var(--text-secondary)', opacity: 0.4 }} />
                <p className="text-sm mt-3" style={{ color: 'var(--text-secondary)' }}>
                  {t.noReviews}
                </p>
              </div>
            )
          )}

          {/* ─ Portfolio ─ */}
          {tab === 'portfolio' && (
            company.portfolio && company.portfolio.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {company.portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="aspect-square rounded-xl overflow-hidden group cursor-pointer"
                  >
                    <Image
                      src={item.url}
                      alt=""
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center py-16 rounded-xl"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <Award size={40} style={{ color: 'var(--text-secondary)', opacity: 0.4 }} />
                <p className="text-sm mt-3" style={{ color: 'var(--text-secondary)' }}>
                  {t.noPortfolio}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* ── Mobile sticky bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 border-t flex gap-3 sm:hidden z-30"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--divider)' }}
      >
        <Link
          href={`/auth/login?redirect=/companies/${company.id}`}
          className="flex-1 flex items-center justify-center rounded-full text-white font-semibold"
          style={{ backgroundColor: 'var(--accent-orange)', height: 52 }}
        >
          {t.bookNow}
        </Link>
        <button
          className="flex items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--bg-surface-alt)', width: 52, height: 52 }}
          aria-label={t.chat}
        >
          <MessageCircle size={20} style={{ color: 'var(--text-primary)' }} />
        </button>
      </div>
    </div>
  );
}

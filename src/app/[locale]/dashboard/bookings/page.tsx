'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { Calendar } from 'lucide-react';
import { getMyBookings, type Booking } from '@/lib/api/bookings.api';
import { StatusBadge } from '@/components/common/StatusBadge';
import { EmptyState } from '@/components/common/EmptyState';

type Tab = 'upcoming' | 'past' | 'cancelled';

function toStatusVariant(status: Booking['status']) {
  if (status === 'pending') return 'pending' as const;
  if (status === 'accepted') return 'active' as const;
  if (status === 'completed') return 'active' as const;
  if (status === 'cancelled' || status === 'declined') return 'cancelled' as const;
  return 'pending' as const;
}

export default function BookingsPage() {
  const t = useTranslations('dashboard');
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('upcoming');
  const { data: bookings = [], isLoading } = useQuery({ queryKey: ['my-bookings'], queryFn: getMyBookings });

  const filtered = bookings.filter((b) => {
    if (tab === 'upcoming') return b.status === 'pending' || b.status === 'accepted';
    if (tab === 'past') return b.status === 'completed';
    return b.status === 'cancelled' || b.status === 'declined';
  });

  const tabs: Tab[] = ['upcoming', 'past', 'cancelled'];

  return (
    <div className="max-w-3xl flex flex-col gap-5">
      <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('bookings')}</h1>

      <div className="flex border-b" style={{ borderColor: 'var(--divider)' }}>
        {tabs.map((tabKey) => (
          <button
            key={tabKey}
            onClick={() => setTab(tabKey)}
            className="px-4 py-2.5 text-sm font-medium border-b-2 capitalize transition-colors"
            style={tab === tabKey
              ? { color: 'var(--accent-orange)', borderColor: 'var(--accent-orange)' }
              : { color: 'var(--text-secondary)', borderColor: 'transparent' }}
          >
            {t(tabKey)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl" style={{ backgroundColor: 'var(--bg-surface)', animation: 'pulse 1.5s infinite' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title={t('noBookings')} cta={{ label: t('exploreServices'), onClick: () => router.push('/services') }} />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((booking) => (
            <Link
              key={booking.id}
              href={`/dashboard/bookings/${booking.id}`}
              className="flex items-center gap-4 p-4 rounded-xl transition-opacity hover:opacity-80"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent-orange-soft)' }}
              >
                <Calendar size={18} style={{ color: 'var(--accent-orange)' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                  {booking.service_title}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {booking.company_name} · {booking.scheduled_date} {booking.scheduled_time}
                </p>
              </div>
              <StatusBadge variant={toStatusVariant(booking.status)} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

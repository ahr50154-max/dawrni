'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { Calendar, Heart, MessageCircle, Search } from 'lucide-react';
import { useAuth } from '@/providers/AuthProvider';
import { getMyBookings } from '@/lib/api/bookings.api';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { StatusBadge } from '@/components/common/StatusBadge';

export default function DashboardOverview() {
  const t = useTranslations('dashboard');
  const { user } = useAuth();
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? user?.email?.split('@')[0] ?? 'there';

  const { data: bookings, isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: getMyBookings,
  });

  const activeBookings = bookings?.filter((b) => b.status === 'pending' || b.status === 'accepted') ?? [];
  const recentBookings = bookings?.slice(0, 5) ?? [];

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      {/* Greeting */}
      <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
        {t('greeting', { name: firstName })}
      </h1>

      {/* Explore Services CTA */}
      <Link
        href="/services"
        className="flex items-center gap-3 p-4 rounded-xl transition-opacity hover:opacity-90"
        style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
        >
          <Search size={18} />
        </div>
        <div>
          <p className="font-semibold text-sm">{t('exploreServices')}</p>
          <p className="text-xs opacity-80">{t('exploreServicesDesc')}</p>
        </div>
      </Link>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Calendar, label: t('activeBookings'), value: activeBookings.length, href: '/dashboard/bookings' },
          { icon: Heart, label: t('savedCount'), value: '—', href: '/dashboard/favorites' },
          { icon: MessageCircle, label: t('unreadMessages'), value: '—', href: '/dashboard/chat' },
        ].map(({ icon: Icon, label, value, href }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col gap-2 p-4 rounded-xl transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <Icon size={20} style={{ color: 'var(--accent-orange)' }} />
            <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{value}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent bookings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>{t('recentBookings')}</h2>
          <Link href="/dashboard/bookings" className="text-sm hover:underline" style={{ color: 'var(--accent-orange)' }}>
            {t('viewAll')}
          </Link>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 rounded-xl skeleton" style={{ backgroundColor: 'var(--bg-surface)' }} />
            ))}
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="rounded-xl p-6 text-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('noBookings')}</p>
            <Link
              href="/services"
              className="mt-3 inline-block text-sm font-medium hover:underline"
              style={{ color: 'var(--accent-orange)' }}
            >
              {t('exploreServices')}
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {recentBookings.map((booking) => (
              <Link
                key={booking.id}
                href={`/dashboard/bookings/${booking.id}`}
                className="flex items-center gap-4 p-4 rounded-xl transition-opacity hover:opacity-80"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                    {booking.service_title}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {booking.company_name} · {booking.scheduled_date}
                  </p>
                </div>
                <StatusBadge variant={booking.status === 'accepted' ? 'active' : booking.status === 'completed' ? 'active' : booking.status as never} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

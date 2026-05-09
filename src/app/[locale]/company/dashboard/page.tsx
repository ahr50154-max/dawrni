'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Briefcase, Calendar, Clock, Star, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface CompanyStats {
  total_services: number;
  total_bookings: number;
  pending_bookings: number;
  average_rating: number | null;
}

interface BookingSummary {
  id: string;
  client_name: string;
  service_name: string;
  scheduled_at: string;
  status: string;
}

export default function CompanyDashboardPage() {
  const t = useTranslations('companyDashboard');

  const { data: stats, isLoading: statsLoading } = useQuery<CompanyStats>({
    queryKey: ['company-stats'],
    queryFn: async () => {
      const { data } = await apiClient.get('/companies/me/stats');
      return data;
    },
  });

  const { data: recentBookings = [], isLoading: bookingsLoading } = useQuery<BookingSummary[]>({
    queryKey: ['company-recent-bookings'],
    queryFn: async () => {
      const { data } = await apiClient.get('/companies/me/bookings?limit=5');
      return Array.isArray(data) ? data : (data?.items ?? []);
    },
  });

  const statCards = [
    { label: t('totalServices'), value: stats?.total_services ?? 0, icon: Briefcase, color: '#3b82f6' },
    { label: t('totalBookings'), value: stats?.total_bookings ?? 0, icon: Calendar, color: 'var(--accent-orange)' },
    { label: t('pendingBookings'), value: stats?.pending_bookings ?? 0, icon: Clock, color: '#f59e0b' },
    { label: t('avgRating'), value: stats?.average_rating != null ? stats.average_rating.toFixed(1) : '—', icon: Star, color: '#22c55e' },
  ];

  const statusStyle = (status: string) => {
    const map: Record<string, { bg: string; color: string }> = {
      pending: { bg: '#f59e0b20', color: '#f59e0b' },
      confirmed: { bg: '#3b82f620', color: '#3b82f6' },
      completed: { bg: '#22c55e20', color: '#22c55e' },
      cancelled: { bg: 'var(--error-soft)', color: 'var(--error)' },
    };
    return map[status] ?? { bg: 'var(--divider)', color: 'var(--text-secondary)' };
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl p-5 flex flex-col gap-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
              <Icon size={20} style={{ color }} />
            </div>
            <div>
              {statsLoading
                ? <div className="h-7 w-12 rounded animate-pulse" style={{ backgroundColor: 'var(--divider)' }} />
                : <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{value}</p>
              }
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--divider)' }}>
          <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>{t('recentBookings')}</h2>
          <Link href="/company/dashboard/bookings" className="text-sm font-medium hover:underline" style={{ color: 'var(--accent-orange)' }}>{t('viewAll')}</Link>
        </div>
        {bookingsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 size={24} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
          </div>
        ) : recentBookings.length === 0 ? (
          <p className="text-sm text-center py-12" style={{ color: 'var(--text-secondary)' }}>{t('noBookings')}</p>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--divider)' }}>
            {recentBookings.map((b) => {
              const s = statusStyle(b.status);
              return (
                <div key={b.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{b.service_name}</p>
                    <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>{b.client_name}</p>
                  </div>
                  <p className="text-xs shrink-0" style={{ color: 'var(--text-secondary)' }}>
                    {new Date(b.scheduled_at).toLocaleDateString()}
                  </p>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0" style={{ backgroundColor: s.bg, color: s.color }}>
                    {t(b.status as 'bookingPending')}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

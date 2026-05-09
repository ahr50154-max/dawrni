'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Loader2, Check, X, CheckCheck } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface Booking {
  id: string;
  client_name: string;
  service_name: string;
  scheduled_at: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

const TABS = ['pending', 'confirmed', 'completed', 'cancelled'] as const;

export default function CompanyBookingsPage() {
  const t = useTranslations('companyDashboard');
  const qc = useQueryClient();
  const [tab, setTab] = useState<typeof TABS[number]>('pending');

  const { data: bookings = [], isLoading } = useQuery<Booking[]>({
    queryKey: ['company-bookings'],
    queryFn: async () => {
      const { data } = await apiClient.get('/companies/me/bookings');
      return Array.isArray(data) ? data : (data?.items ?? []);
    },
  });

  const actionMutation = useMutation({
    mutationFn: async ({ id, action }: { id: string; action: 'accept' | 'decline' | 'complete' }) => {
      await apiClient.patch(`/bookings/${id}/status`, { action });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['company-bookings'] }),
  });

  const filtered = bookings.filter((b) => b.status === tab);

  const statusColor = (s: string) => {
    const map: Record<string, { bg: string; color: string }> = {
      pending: { bg: '#f59e0b20', color: '#f59e0b' },
      confirmed: { bg: '#3b82f620', color: '#3b82f6' },
      completed: { bg: '#22c55e20', color: '#22c55e' },
      cancelled: { bg: 'var(--error-soft)', color: 'var(--error)' },
    };
    return map[s] ?? { bg: 'var(--divider)', color: 'var(--text-secondary)' };
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('bookings')}</h1>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl p-1" style={{ backgroundColor: 'var(--bg-surface)' }}>
        {TABS.map((tabKey) => {
          const count = bookings.filter((b) => b.status === tabKey).length;
          return (
            <button
              key={tabKey}
              onClick={() => setTab(tabKey)}
              className="flex-1 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
              style={tab === tabKey
                ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
                : { color: 'var(--text-secondary)' }}
            >
              {t(`booking${tabKey.charAt(0).toUpperCase() + tabKey.slice(1)}` as 'bookingPending')}
              {count > 0 && (
                <span className="rounded-full px-1.5 text-xs font-bold" style={{ backgroundColor: tab === tabKey ? 'rgba(255,255,255,0.3)' : 'var(--divider)', color: tab === tabKey ? 'white' : 'var(--text-secondary)' }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-center py-20" style={{ color: 'var(--text-secondary)' }}>{t('noBookings')}</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((b) => {
            const s = statusColor(b.status);
            return (
              <div key={b.id} className="rounded-2xl p-5 flex flex-col gap-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{b.service_name}</p>
                    <p className="text-sm mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>{b.client_name}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0" style={{ backgroundColor: s.bg, color: s.color }}>
                    {t(`booking${b.status.charAt(0).toUpperCase() + b.status.slice(1)}` as 'bookingPending')}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <span>{new Date(b.scheduled_at).toLocaleString()}</span>
                </div>

                {b.notes && (
                  <p className="text-sm rounded-lg px-3 py-2" style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }}>
                    {b.notes}
                  </p>
                )}

                {b.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => actionMutation.mutate({ id: b.id, action: 'accept' })}
                      disabled={actionMutation.isPending}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white disabled:opacity-60"
                      style={{ backgroundColor: '#22c55e' }}
                    >
                      <Check size={14} /> {t('bookingAccept')}
                    </button>
                    <button
                      onClick={() => actionMutation.mutate({ id: b.id, action: 'decline' })}
                      disabled={actionMutation.isPending}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white disabled:opacity-60"
                      style={{ backgroundColor: 'var(--error)' }}
                    >
                      <X size={14} /> {t('bookingDecline')}
                    </button>
                  </div>
                )}

                {b.status === 'confirmed' && (
                  <button
                    onClick={() => actionMutation.mutate({ id: b.id, action: 'complete' })}
                    disabled={actionMutation.isPending}
                    className="self-start flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white disabled:opacity-60"
                    style={{ backgroundColor: 'var(--accent-orange)' }}
                  >
                    <CheckCheck size={14} /> {t('bookingComplete')}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

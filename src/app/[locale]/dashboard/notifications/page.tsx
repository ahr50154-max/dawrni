'use client';

import { useTranslations } from 'next-intl';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bell, CheckCheck } from 'lucide-react';
import { apiClient } from '@/lib/api/client';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate } from '@/lib/utils/format-date';

interface Notification {
  id: string;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export default function NotificationsPage() {
  const t = useTranslations('dashboard');
  const queryClient = useQueryClient();

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ['notifications'],
    queryFn: async () => {
      const { data } = await apiClient.get('/notifications');
      return Array.isArray(data) ? data : [];
    },
  });

  const markAllMutation = useMutation({
    mutationFn: () => apiClient.patch('/notifications/read', {}),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  return (
    <div className="max-w-2xl flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('notifications')}</h1>
        {notifications.some((n) => !n.is_read) && (
          <button
            onClick={() => markAllMutation.mutate()}
            className="flex items-center gap-1.5 text-sm font-medium"
            style={{ color: 'var(--accent-orange)' }}
          >
            <CheckCheck size={16} /> {t('markAllRead')}
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState title={t('noNotifications')} />
      ) : (
        <div className="flex flex-col gap-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="flex items-start gap-3 p-4 rounded-xl"
              style={{
                backgroundColor: n.is_read ? 'var(--bg-surface)' : 'var(--accent-orange-soft)',
                opacity: n.is_read ? 0.8 : 1,
              }}
            >
              <Bell size={18} style={{ color: 'var(--accent-orange)', marginTop: 2 }} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{n.body}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {formatDate(n.created_at)}
                </p>
              </div>
              {!n.is_read && (
                <span className="w-2 h-2 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: 'var(--accent-orange)' }} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

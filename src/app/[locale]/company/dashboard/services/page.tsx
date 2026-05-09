'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface CompanyService {
  id: string;
  name: string;
  price: number | null;
  status: string;
  category_name?: string;
  average_rating?: number;
}

export default function CompanyServicesPage() {
  const t = useTranslations('companyDashboard');
  const tStatus = useTranslations('statusBadge');
  const qc = useQueryClient();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const { data: services = [], isLoading } = useQuery<CompanyService[]>({
    queryKey: ['company-services'],
    queryFn: async () => {
      const { data } = await apiClient.get('/companies/me/services');
      return Array.isArray(data) ? data : (data?.items ?? []);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/services/${id}`);
    },
    onMutate: (id) => setDeletingId(id),
    onSettled: () => { setDeletingId(null); setConfirmId(null); },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['company-services'] }),
  });

  const statusColor = (s: string) => {
    const map: Record<string, string> = { active: '#22c55e', pending: '#f59e0b', hidden: '#6b7280' };
    return map[s] ?? '#6b7280';
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('services')}</h1>
        <Link
          href="/company/dashboard/services/new"
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          <Plus size={16} />
          {t('addService')}
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
        </div>
      ) : services.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 rounded-2xl" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('noServices')}</p>
          <Link
            href="/company/dashboard/services/new"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: 'var(--accent-orange)' }}
          >
            <Plus size={16} />
            {t('addService')}
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <div className="divide-y" style={{ borderColor: 'var(--divider)' }}>
            {services.map((svc) => (
              <div key={svc.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{svc.name}</p>
                  {svc.category_name && (
                    <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-secondary)' }}>{svc.category_name}</p>
                  )}
                </div>
                {svc.price != null && (
                  <p className="text-sm font-semibold shrink-0" style={{ color: 'var(--accent-orange)' }}>€{svc.price}</p>
                )}
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                  style={{ backgroundColor: `${statusColor(svc.status)}20`, color: statusColor(svc.status) }}
                >
                  {tStatus(svc.status as 'active')}
                </span>

                {confirmId === svc.id ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => deleteMutation.mutate(svc.id)}
                      disabled={deletingId === svc.id}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full text-white disabled:opacity-60"
                      style={{ backgroundColor: 'var(--error)' }}
                    >
                      {deletingId === svc.id ? <Loader2 size={12} className="animate-spin" /> : t('deleteService')}
                    </button>
                    <button onClick={() => setConfirmId(null)} className="text-xs hover:underline" style={{ color: 'var(--text-secondary)' }}>✕</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 shrink-0">
                    <Link
                      href={`/company/dashboard/services/${svc.id}`}
                      className="p-2 rounded-lg transition-colors hover:opacity-80"
                      style={{ color: 'var(--text-secondary)' }}
                      aria-label={t('editService')}
                    >
                      <Pencil size={15} />
                    </Link>
                    <button
                      onClick={() => setConfirmId(svc.id)}
                      className="p-2 rounded-lg transition-colors hover:opacity-80"
                      style={{ color: 'var(--error)' }}
                      aria-label={t('deleteService')}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

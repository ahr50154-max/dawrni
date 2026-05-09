'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import { ServiceCard } from '@/components/common/ServiceCard';
import { EmptyState } from '@/components/common/EmptyState';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import type { FeaturedService } from '@/types';

export default function FavoritesPage() {
  const t = useTranslations('dashboard');
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: favorites = [], isLoading } = useQuery<FeaturedService[]>({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data } = await apiClient.get('/favorites');
      return Array.isArray(data) ? data : [];
    },
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/favorites/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['favorites'] });
      const prev = queryClient.getQueryData<FeaturedService[]>(['favorites']);
      queryClient.setQueryData<FeaturedService[]>(['favorites'], (old) => old?.filter((s) => s.id !== id) ?? []);
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(['favorites'], ctx.prev);
    },
  });

  return (
    <div className="max-w-4xl flex flex-col gap-5">
      <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('savedServices')}</h1>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : favorites.length === 0 ? (
        <EmptyState
          title={t('noFavorites')}
          cta={{ label: t('exploreServices'), onClick: () => router.push('/services') }}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isFavorited
              onFavoriteToggle={(id) => toggleMutation.mutate(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { getBookingById, cancelBooking } from '@/lib/api/bookings.api';
import { apiClient } from '@/lib/api/client';
import { StatusBadge } from '@/components/common/StatusBadge';

function toStatusVariant(status: string) {
  if (status === 'accepted') return 'active' as const;
  if (status === 'completed') return 'active' as const;
  if (status === 'pending') return 'pending' as const;
  return 'cancelled' as const;
}

export default function BookingDetailPage() {
  const t = useTranslations('dashboard');
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const { data: booking, isLoading } = useQuery({
    queryKey: ['booking', id],
    queryFn: () => getBookingById(id),
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['booking', id] });
      toast.success('Booking cancelled');
    },
    onError: () => toast.error('Failed to cancel booking'),
  });

  const reviewMutation = useMutation({
    mutationFn: () => apiClient.post('/reviews', { booking_id: id, service_id: booking?.service_id, rating, comment }),
    onSuccess: () => {
      setShowReview(false);
      toast.success('Review submitted!');
    },
    onError: () => toast.error('Failed to submit review'),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
      </div>
    );
  }

  if (!booking) {
    return <p style={{ color: 'var(--text-secondary)' }}>Booking not found.</p>;
  }

  const canCancel = booking.status === 'pending' || booking.status === 'accepted';
  const canReview = booking.status === 'completed';

  return (
    <div className="max-w-2xl flex flex-col gap-5">
      <Link
        href="/dashboard/bookings"
        className="flex items-center gap-2 text-sm font-medium hover:underline"
        style={{ color: 'var(--accent-orange)' }}
      >
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="rounded-xl p-5 flex flex-col gap-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="flex items-start justify-between">
          <h1 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
            {booking.service_title}
          </h1>
          <StatusBadge variant={toStatusVariant(booking.status)} />
        </div>

        <div className="flex flex-col gap-2 text-sm">
          {[
            { label: t('provider'), value: booking.company_name },
            { label: t('scheduledTime'), value: `${booking.scheduled_date} ${booking.scheduled_time}` },
            ...(booking.notes ? [{ label: t('bookingNotes'), value: booking.notes }] : []),
          ].map(({ label, value }) => (
            <div key={label} className="flex gap-2">
              <span className="w-32 shrink-0" style={{ color: 'var(--text-secondary)' }}>{label}</span>
              <span style={{ color: 'var(--text-primary)' }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Status timeline */}
        <div className="flex flex-col gap-1 pt-2 border-t" style={{ borderColor: 'var(--divider)' }}>
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>{t('statusTimeline')}</p>
          {(['pending', 'accepted', 'completed'] as const).map((s, i) => {
            const statuses = ['pending', 'accepted', 'completed', 'cancelled', 'declined'];
            const currentIdx = statuses.indexOf(booking.status);
            const stepIdx = statuses.indexOf(s);
            const done = currentIdx >= stepIdx;
            return (
              <div key={s} className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: done ? 'var(--accent-orange)' : 'var(--bg-surface-alt)' }}
                />
                <span className="text-sm capitalize" style={{ color: done ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {s}
                </span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap pt-2 border-t" style={{ borderColor: 'var(--divider)' }}>
          {canCancel && (
            <button
              onClick={() => cancelMutation.mutate()}
              disabled={cancelMutation.isPending}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-50"
              style={{ backgroundColor: 'var(--error)', color: 'white' }}
            >
              {cancelMutation.isPending && <Loader2 size={14} className="animate-spin" />}
              {t('cancelBooking')}
            </button>
          )}
          {booking.conversation_id && (
            <Link
              href={`/dashboard/chat/${booking.conversation_id}`}
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
            >
              {t('messageProvider')}
            </Link>
          )}
          {canReview && (
            <button
              onClick={() => setShowReview(true)}
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ backgroundColor: 'var(--accent-orange-soft)', color: 'var(--accent-orange)' }}
            >
              {t('leaveReview')}
            </button>
          )}
        </div>
      </div>

      {/* Review modal */}
      {showReview && (
        <div
          className="rounded-xl p-5 flex flex-col gap-4"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>{t('leaveReview')}</h2>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} onClick={() => setRating(s)} aria-label={`${s} stars`}>
                <Star
                  size={28}
                  style={{ color: s <= rating ? 'var(--accent-orange)' : 'var(--bg-surface-alt)' }}
                  fill={s <= rating ? 'var(--accent-orange)' : 'none'}
                />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t('reviewCommentPlaceholder')}
            rows={3}
            className="resize-none rounded-xl p-3 text-sm outline-none"
            style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)', border: '1px solid var(--divider)' }}
          />
          <div className="flex gap-3">
            <button
              onClick={() => setShowReview(false)}
              className="flex-1 py-2.5 rounded-lg text-sm font-medium"
              style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
            <button
              onClick={() => reviewMutation.mutate()}
              disabled={reviewMutation.isPending}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent-orange)' }}
            >
              {reviewMutation.isPending && <Loader2 size={14} className="animate-spin" />}
              {t('submitReview')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

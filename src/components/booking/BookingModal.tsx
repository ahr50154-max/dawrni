'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { toast } from 'sonner';
import {
  createBooking,
  getServiceAvailability,
  type AvailabilitySlot,
} from '@/lib/api/bookings.api';
import type { ServiceListItem } from '@/types';

interface BookingModalProps {
  service: Pick<ServiceListItem, 'id' | 'title'> & {
    company: { name: string; logo_url: string | null };
  };
  isOpen: boolean;
  onClose: () => void;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatSlotTime(iso: string, locale: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
}

export function BookingModal({ service, isOpen, onClose }: BookingModalProps) {
  const t = useTranslations('booking');
  const locale = useLocale();
  const router = useRouter();

  const today = new Date();
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [stripOffset, setStripOffset] = useState(0);
  const [selectedSlotStartsAt, setSelectedSlotStartsAt] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingAvail, setLoadingAvail] = useState(false);
  const [availError, setAvailError] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [conflictError, setConflictError] = useState(false);

  const dates = Array.from({ length: 14 }, (_, i) => addDays(today, i));
  const selectedDate = dates[selectedDateIdx];

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setLoadingAvail(true);
    setAvailError(null);
    setSelectedSlotStartsAt(null);
    getServiceAvailability(service.id, toIsoDate(selectedDate))
      .then((data) => { if (!cancelled) setSlots(data); })
      .catch((err) => {
        if (cancelled) return;
        // eslint-disable-next-line no-console
        console.error('availability_fetch_failed', err);
        const msg = (err && (err.message || err.code)) ? `${err.code ?? ''} ${err.message ?? ''}`.trim() : 'Failed to load availability';
        setAvailError(msg);
        setSlots([]);
      })
      .finally(() => { if (!cancelled) setLoadingAvail(false); });
    return () => { cancelled = true; };
  }, [isOpen, service.id, selectedDateIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleConfirm = async () => {
    if (!selectedSlotStartsAt) return;
    setBooking(true);
    setConflictError(false);
    try {
      const created = await createBooking({
        serviceId: service.id,
        scheduledAt: selectedSlotStartsAt,
        notes: notes.trim() || undefined,
      });
      toast.success(t('successToast'));
      onClose();
      if (created?.conversationId) {
        router.push(`/dashboard/chat/${created.conversationId}`);
      } else {
        router.push('/dashboard/bookings');
      }
    } catch (err: unknown) {
      const apiErr = err as { code?: string };
      if (apiErr?.code === 'SLOT_UNAVAILABLE') {
        setConflictError(true);
        setSelectedSlotStartsAt(null);
      } else {
        toast.error('Booking failed. Please try again.');
      }
    } finally {
      setBooking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-lg rounded-t-2xl md:rounded-2xl flex flex-col overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', maxHeight: '90dvh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--divider)' }} />
        </div>

        <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: 'var(--divider)' }}>
          <div className="flex-1">
            <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{service.title}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{service.company.name}</p>
          </div>
          <button onClick={onClose} aria-label="Close" style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col gap-5 p-5 overflow-y-auto">
          <h2 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>{t('title')}</h2>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setStripOffset((o) => Math.max(0, o - 1))}
              disabled={stripOffset === 0}
              className="p-1 disabled:opacity-40"
              aria-label="Previous"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2 overflow-x-auto flex-1 scrollbar-none">
              {dates.slice(stripOffset, stripOffset + 7).map((date, i) => {
                const idx = stripOffset + i;
                const isSelected = idx === selectedDateIdx;
                const weekday = date.toLocaleDateString(locale, { weekday: 'short' });
                const dayMonth = date.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
                return (
                  <button
                    key={idx}
                    onClick={() => { setSelectedDateIdx(idx); setSelectedSlotStartsAt(null); }}
                    className="flex flex-col items-center px-3 py-2 rounded-xl shrink-0 transition-colors text-xs"
                    style={isSelected
                      ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
                      : { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)' }}
                  >
                    <span className="font-semibold">{weekday}</span>
                    <span>{dayMonth}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setStripOffset((o) => Math.min(7, o + 1))}
              disabled={stripOffset >= 7}
              className="p-1 disabled:opacity-40"
              aria-label="Next"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {loadingAvail ? (
            <div className="flex justify-center py-6">
              <Loader2 size={24} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
            </div>
          ) : availError ? (
            <p className="text-sm text-center py-4" style={{ color: 'var(--error)' }}>{availError}</p>
          ) : slots.length === 0 ? (
            <p className="text-sm text-center py-4" style={{ color: 'var(--text-secondary)' }}>{t('noSlots')}</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot) => {
                const isAvailable = slot.status === 'available';
                const isSelected = selectedSlotStartsAt === slot.startsAt;
                return (
                  <button
                    key={slot.startsAt}
                    onClick={() => {
                      if (isAvailable) {
                        setSelectedSlotStartsAt(slot.startsAt);
                        setConflictError(false);
                      }
                    }}
                    disabled={!isAvailable}
                    className="py-2.5 rounded-xl text-sm font-medium transition-colors"
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
                        : isAvailable
                          ? { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }
                          : { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)', opacity: 0.4 }
                    }
                  >
                    {formatSlotTime(slot.startsAt, locale)}
                  </button>
                );
              })}
            </div>
          )}

          {conflictError && (
            <p className="text-sm" style={{ color: 'var(--error)' }}>{t('slotBooked')}</p>
          )}

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('notesLabel')}</label>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('notesMax', { count: notes.length })}
              </span>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, 240))}
              placeholder={t('notesPlaceholder')}
              rows={3}
              className="resize-none rounded-xl p-3 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-primary)',
                border: '1px solid var(--divider)',
              }}
            />
          </div>

          <button
            onClick={handleConfirm}
            disabled={!selectedSlotStartsAt || booking}
            className="flex items-center justify-center gap-2 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
            style={{ height: 52, backgroundColor: 'var(--accent-orange)' }}
          >
            {booking && <Loader2 size={18} className="animate-spin" />}
            {t('confirmButton')}
          </button>
        </div>
      </div>
    </div>
  );
}

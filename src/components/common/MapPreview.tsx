'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { MapPreviewProps } from '@/types';

export function MapPreview({ lat, lng, zoom = 14, distanceLabel, className }: MapPreviewProps) {
  const t = useTranslations('mapPreview');
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { rootMargin: '200px' },
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const mapUrl = token
    ? `https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/pin-s+F58220(${lng},${lat})/${lng},${lat},${zoom}/600x300@2x?access_token=${token}`
    : null;

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden rounded-xl', className)}
      style={{ backgroundColor: 'var(--bg-surface-alt)', minHeight: 160 }}
    >
      {visible && mapUrl ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mapUrl}
            alt={t('mapAlt')}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {distanceLabel && (
            <span
              className="absolute bottom-2 left-2 text-xs font-medium px-2 py-1 rounded-full"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            >
              {distanceLabel}
            </span>
          )}
        </>
      ) : visible && !mapUrl ? (
        <div className="flex flex-col items-center justify-center h-40 gap-2">
          <MapPin size={24} style={{ color: 'var(--text-secondary)' }} />
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {t('noMap')}
          </span>
        </div>
      ) : null}
    </div>
  );
}

'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ImageGalleryProps } from '@/types';

export function ImageGallery({ images, initialIndex = 0, onClose }: ImageGalleryProps) {
  const t = useTranslations('imageGallery');
  const [current, setCurrent] = useState(initialIndex);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const prev = useCallback(() => setCurrent((c) => (c > 0 ? c - 1 : images.length - 1)), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c < images.length - 1 ? c + 1 : 0)), [images.length]);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, prev, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev();
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.92)' }}
      role="dialog"
      aria-modal
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close */}
      <button
        ref={closeButtonRef}
        onClick={onClose}
        aria-label={t('close')}
        className="absolute top-4 right-4 p-2 rounded-full transition-colors hover:opacity-70"
        style={{ color: 'white' }}
      >
        <X size={24} />
      </button>

      {/* Main image */}
      <div className="relative flex-1 w-full flex items-center justify-center px-12">
        {images[current]?.url && (
          <div className="relative max-w-4xl w-full" style={{ maxHeight: '70vh', aspectRatio: '16/9' }}>
            <Image
              src={images[current].url}
              alt={images[current].alt ?? `Image ${current + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        )}
      </div>

      {/* Prev / Next */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label={t('previous')}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors hover:opacity-70"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={next}
            aria-label={t('next')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors hover:opacity-70"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 pb-4 px-4 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={t('thumbnail', { index: i + 1 })}
              className="flex-shrink-0 w-14 h-10 rounded overflow-hidden transition-opacity"
              style={{ opacity: i === current ? 1 : 0.5 }}
            >
              {img.url && (
                <Image
                  src={img.url}
                  alt={img.alt ?? `Thumbnail ${i + 1}`}
                  width={56}
                  height={40}
                  className="object-cover w-full h-full"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

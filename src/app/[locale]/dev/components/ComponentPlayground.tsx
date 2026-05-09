'use client';

import { useState, useCallback, useRef } from 'react';
import { ServiceCard } from '@/components/common/ServiceCard';
import { CompanyCard } from '@/components/common/CompanyCard';
import { CategoryChip } from '@/components/common/CategoryChip';
import { StarRating } from '@/components/common/StarRating';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SearchBar } from '@/components/common/SearchBar';
import { Pagination } from '@/components/common/Pagination';
import { EmptyState } from '@/components/common/EmptyState';
import { SkeletonCard } from '@/components/common/SkeletonCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { toast } from '@/components/common/Toast';
import { Modal } from '@/components/common/Modal';
import { BottomSheet } from '@/components/common/BottomSheet';
import { MapPreview } from '@/components/common/MapPreview';
import { ImageGallery } from '@/components/common/ImageGallery';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { useTheme } from '@/providers/ThemeProvider';

const MOCK_SERVICE = {
  id: '1',
  title: 'Professionelle Hausreinigung',
  description: 'Tiefenreinigung für Häuser und Wohnungen – sauber und gründlich.',
  price: 89,
  is_price_negotiable: false,
  status: 'active' as const,
  city: 'Berlin',
  country: 'DE',
  average_rating: 4.8,
  review_count: 42,
  cover_image_url: null,
  company: { id: 'c1', name: 'CleanPro GmbH', logo_url: null, is_certified: true },
  category: { id: 'cat1', name: 'Hausreinigung', slug: 'hausreinigung', icon_url: null },
};

const MOCK_COMPANY = {
  id: 'c1',
  name: 'CleanPro GmbH',
  logo_url: null,
  city: 'Berlin',
  category: 'Hausreinigung',
  average_rating: 4.5,
  review_count: 23,
  is_certified: true,
};

export default function ComponentPlayground() {
  const { theme, toggleTheme } = useTheme();
  const [favMap, setFavMap] = useState<Record<string, boolean>>({ '1': false, '2': true, '3': false });
  const [rating, setRating] = useState(3);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastAnimMs, setLastAnimMs] = useState<number | null>(null);
  const animStartRef = useRef<number | null>(null);

  const toggleFav = useCallback((id: string) => {
    animStartRef.current = performance.now();
    setFavMap((m) => ({ ...m, [id]: !m[id] }));
    setTimeout(() => {
      if (animStartRef.current !== null) {
        setLastAnimMs(Math.round(performance.now() - animStartRef.current));
        animStartRef.current = null;
      }
    }, 250);
  }, []);

  return (
    <div
      className="min-h-screen p-6 md:p-10"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Component Playground</h1>
          <div className="flex items-center gap-3">
            <LanguageToggle currentLocale="de" />
            <button
              onClick={toggleTheme}
              className="px-3 py-1.5 rounded-lg text-sm"
              style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
            >
              Theme: {theme}
            </button>
          </div>
        </header>

        {/* ── Bookmark Animation Test ── */}
        <Section title="Bookmark Animation Test (≤220ms)">
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Click a bookmark icon. Timer shows last animation duration.
            {lastAnimMs !== null && (
              <span
                className="ml-2 font-semibold"
                style={{ color: lastAnimMs <= 220 ? 'var(--success)' : 'var(--error)' }}
              >
                Last: {lastAnimMs}ms {lastAnimMs <= 220 ? '✓' : '✗'}
              </span>
            )}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['1', '2', '3'] as const).map((id) => (
              <ServiceCard
                key={id}
                service={{ ...MOCK_SERVICE, id, title: id === '2' ? 'Pre-Favorited Service' : MOCK_SERVICE.title }}
                isFavorited={favMap[id] ?? false}
                onFavoriteToggle={toggleFav}
              />
            ))}
          </div>
        </Section>

        {/* ── ServiceCard ── */}
        <Section title="ServiceCard">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ServiceCard service={MOCK_SERVICE} isFavorited={false} onFavoriteToggle={toggleFav} />
            <ServiceCard service={{ ...MOCK_SERVICE, id: '10', price: null, is_price_negotiable: true }} isFavorited={true} onFavoriteToggle={toggleFav} />
          </div>
        </Section>

        {/* ── CompanyCard ── */}
        <Section title="CompanyCard">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CompanyCard company={MOCK_COMPANY} />
            <CompanyCard company={{ ...MOCK_COMPANY, id: 'c2', name: 'Renovix AG', is_certified: false, average_rating: 3.2 }} />
          </div>
        </Section>

        {/* ── CategoryChip ── */}
        <Section title="CategoryChip">
          <div className="flex gap-6 flex-wrap">
            {['sm', 'lg'].map((s) =>
              ['Reinigung', 'Renovierung', 'Garten'].map((name, i) => (
                <CategoryChip key={`${s}-${i}`} id={`${s}-${i}`} name={name} slug={name.toLowerCase()} icon_url={null} size={s as 'sm' | 'lg'} />
              ))
            )}
          </div>
        </Section>

        {/* ── StarRating ── */}
        <Section title="StarRating">
          <div className="flex flex-col gap-3">
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <div key={sz} className="flex items-center gap-3">
                <span className="text-xs w-6 uppercase" style={{ color: 'var(--text-secondary)' }}>{sz}</span>
                <StarRating value={4.5} size={sz} />
              </div>
            ))}
            <div className="flex items-center gap-3 mt-2">
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Interactive:</span>
              <StarRating value={rating} size="lg" interactive onChange={setRating} />
              <span className="text-sm">{rating}/5</span>
            </div>
          </div>
        </Section>

        {/* ── StatusBadge ── */}
        <Section title="StatusBadge">
          <div className="flex flex-wrap gap-2">
            {(['active', 'pending', 'hidden', 'cancelled', 'expired', 'certified'] as const).map((v) => (
              <StatusBadge key={v} variant={v} />
            ))}
          </div>
        </Section>

        {/* ── SearchBar ── */}
        <Section title="SearchBar">
          <SearchBar />
        </Section>

        {/* ── Pagination ── */}
        <Section title="Pagination">
          <div className="flex flex-col gap-4">
            <Pagination variant="numbered" currentPage={page} totalPages={5} onPageChange={setPage} />
            <Pagination variant="load-more" onLoadMore={() => toast.info('Loading more...')} />
          </div>
        </Section>

        {/* ── EmptyState ── */}
        <Section title="EmptyState">
          <EmptyState cta={{ label: 'Browse Services', onClick: () => toast.info('CTA clicked') }} />
        </Section>

        {/* ── SkeletonCard ── */}
        <Section title="SkeletonCard">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </Section>

        {/* ── LoadingSpinner ── */}
        <Section title="LoadingSpinner">
          <div className="flex gap-8 items-center">
            <LoadingSpinner variant="inline" />
            <LoadingSpinner variant="section" label="Dienste werden geladen..." />
          </div>
        </Section>

        {/* ── Toast ── */}
        <Section title="Toast">
          <div className="flex flex-wrap gap-2">
            {(['success', 'error', 'info', 'warning'] as const).map((type) => (
              <button
                key={type}
                onClick={() => toast[type](`${type} toast example`)}
                className="px-3 py-2 rounded-lg text-sm capitalize"
                style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
              >
                {type}
              </button>
            ))}
          </div>
        </Section>

        {/* ── Modal ── */}
        <Section title="Modal">
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-lg text-sm text-white"
            style={{ backgroundColor: 'var(--accent-orange)' }}
          >
            Open Modal
          </button>
          <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Beispiel Modal">
            <p className="text-sm py-2" style={{ color: 'var(--text-secondary)' }}>
              Modal content goes here. Focus is trapped. Escape closes.
            </p>
          </Modal>
        </Section>

        {/* ── BottomSheet ── */}
        <Section title="BottomSheet">
          <button
            onClick={() => setSheetOpen(true)}
            className="px-4 py-2 rounded-lg text-sm text-white"
            style={{ backgroundColor: 'var(--accent-orange)' }}
          >
            Open Bottom Sheet
          </button>
          <BottomSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)} title="Filter">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Sheet content. Drag handle at top. Escape closes.
            </p>
          </BottomSheet>
        </Section>

        {/* ── MapPreview ── */}
        <Section title="MapPreview (static, graceful degradation)">
          <div className="h-40 rounded-xl overflow-hidden">
            <MapPreview lat={52.52} lng={13.405} zoom={13} distanceLabel="2.3 km" className="h-40" />
          </div>
        </Section>

        {/* ── ImageGallery ── */}
        <Section title="ImageGallery">
          <button
            onClick={() => setGalleryOpen(true)}
            className="px-4 py-2 rounded-lg text-sm text-white"
            style={{ backgroundColor: 'var(--accent-orange)' }}
          >
            Open Gallery (arrow keys + Escape)
          </button>
          {galleryOpen && (
            <ImageGallery
              images={[
                { url: 'https://placehold.co/800x450/1E2028/F58220?text=Image+1', alt: 'Image 1' },
                { url: 'https://placehold.co/800x450/252830/F58220?text=Image+2', alt: 'Image 2' },
                { url: 'https://placehold.co/800x450/15171C/F58220?text=Image+3', alt: 'Image 3' },
              ]}
              onClose={() => setGalleryOpen(false)}
            />
          )}
        </Section>

        {/* ── ConfirmDialog ── */}
        <Section title="ConfirmDialog">
          <button
            onClick={() => setConfirmOpen(true)}
            className="px-4 py-2 rounded-lg text-sm text-white"
            style={{ backgroundColor: 'var(--error)' }}
          >
            Delete (destructive)
          </button>
          <ConfirmDialog
            isOpen={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            onConfirm={() => toast.success('Confirmed!')}
            title="Eintrag löschen?"
            body="Diese Aktion kann nicht rückgängig gemacht werden."
            destructive
          />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2
        className="text-base font-semibold mb-4 pb-2 border-b"
        style={{ borderColor: 'var(--divider)', color: 'var(--text-secondary)' }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

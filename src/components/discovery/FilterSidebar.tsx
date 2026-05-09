'use client';

import { useState, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { X, ChevronDown, ChevronUp, MapPin, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Category, ServiceFilters } from '@/types';

interface FilterSidebarProps {
  categories: Category[];
  initialFilters: ServiceFilters;
  /** If true, renders inline (desktop). If false, caller controls visibility via a sheet. */
  inline?: boolean;
  onClose?: () => void;
}

const SORT_OPTIONS = [
  { value: 'relevance', labelKey: 'sortRelevance' },
  { value: 'newest', labelKey: 'sortNewest' },
  { value: 'price_asc', labelKey: 'sortPriceAsc' },
  { value: 'price_desc', labelKey: 'sortPriceDesc' },
  { value: 'rating', labelKey: 'sortRating' },
] as const;

const RADIUS_OPTIONS = [5, 10, 25, 50, 100];

function AccordionSection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b last:border-b-0" style={{ borderColor: 'var(--divider)' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3.5 text-sm font-bold"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

export function FilterSidebar({ categories, initialFilters, inline = true, onClose }: FilterSidebarProps) {
  const t = useTranslations('discovery');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(initialFilters.q ?? '');
  const [city, setCity] = useState(initialFilters.city ?? '');
  const [categoryId, setCategoryId] = useState(initialFilters.category_id ?? '');
  const [minPrice, setMinPrice] = useState<string>(initialFilters.min_price != null ? String(initialFilters.min_price) : '');
  const [maxPrice, setMaxPrice] = useState<string>(initialFilters.max_price != null ? String(initialFilters.max_price) : '');
  const [minRating, setMinRating] = useState<number>(initialFilters.min_rating ?? 0);
  const [sort, setSort] = useState<string>(initialFilters.sort ?? 'relevance');
  const [radius, setRadius] = useState<number>(initialFilters.radius ?? 25);
  const [geoLoading, setGeoLoading] = useState(false);
  const [lat, setLat] = useState<number | undefined>(initialFilters.lat);
  const [lng, setLng] = useState<number | undefined>(initialFilters.lng);

  const apply = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    const set = (k: string, v: string | undefined) => {
      if (v) params.set(k, v); else params.delete(k);
    };
    set('q', q || undefined);
    set('city', city || undefined);
    set('category_id', categoryId || undefined);
    set('min_price', minPrice || undefined);
    set('max_price', maxPrice || undefined);
    set('min_rating', minRating > 0 ? String(minRating) : undefined);
    set('sort', sort !== 'relevance' ? sort : undefined);
    set('radius', String(radius));
    if (lat != null) params.set('lat', String(lat)); else params.delete('lat');
    if (lng != null) params.set('lng', String(lng)); else params.delete('lng');
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
    onClose?.();
  }, [q, city, categoryId, minPrice, maxPrice, minRating, sort, radius, lat, lng, pathname, searchParams, router, onClose]);

  const reset = useCallback(() => {
    setQ(''); setCity(''); setCategoryId(''); setMinPrice(''); setMaxPrice('');
    setMinRating(0); setSort('relevance'); setRadius(25); setLat(undefined); setLng(undefined);
    router.push(pathname);
    onClose?.();
  }, [pathname, router, onClose]);

  const requestGeo = () => {
    if (!navigator.geolocation) return;
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setGeoLoading(false);
      },
      () => setGeoLoading(false),
    );
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-surface-alt)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
    borderRadius: 8,
    height: 44,
    padding: '0 14px',
    fontSize: 14,
    width: '100%',
    outline: 'none',
  };

  return (
    <aside
      className="flex flex-col gap-0 overflow-y-auto"
      style={{ backgroundColor: inline ? 'transparent' : 'var(--bg-surface)', padding: inline ? 0 : 16 }}
    >
      {/* Header (sheet only) */}
      <div className={inline ? 'mb-2 flex items-center justify-between' : 'mb-4 flex items-center justify-between'}>
        <div>
          <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{t('filters')}</span>
          {inline && (
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t('servicesDescription')}
            </p>
          )}
        </div>
        {!inline && (
          <button onClick={onClose} aria-label={t('closeFilters')} style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* Keyword */}
      <AccordionSection title={t('filterKeyword')} defaultOpen>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('keywordPlaceholder')}
          style={inputStyle}
        />
      </AccordionSection>

      {/* Category */}
      <AccordionSection title={t('filterCategory')} defaultOpen>
        <div className="flex max-h-52 flex-col gap-1.5 overflow-y-auto pr-1">
          <label className="flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-1">
            <input
              type="radio"
              name="category"
              checked={!categoryId}
              onChange={() => setCategoryId('')}
              style={{ accentColor: 'var(--accent-orange)' }}
            />
            <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{t('allCategories')}</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-1">
              <input
                type="radio"
                name="category"
                checked={categoryId === cat.id}
                onChange={() => setCategoryId(cat.id)}
                style={{ accentColor: 'var(--accent-orange)' }}
              />
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{cat.name}</span>
              {cat.service_count != null && (
                <span className="text-xs ml-auto" style={{ color: 'var(--text-secondary)' }}>
                  {cat.service_count}
                </span>
              )}
            </label>
          ))}
        </div>
      </AccordionSection>

      {/* Location */}
      <AccordionSection title={t('filterLocation')}>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t('cityPlaceholder')}
            style={inputStyle}
          />
          <button
            onClick={requestGeo}
            disabled={geoLoading}
            className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{ color: 'var(--accent-orange)' }}
          >
            {geoLoading ? <Loader2 size={14} className="animate-spin" /> : <MapPin size={14} />}
            {t('useMyLocation')}
          </button>
          {lat != null && (
            <>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                {t('radius')}: {radius} km
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full"
                style={{ accentColor: 'var(--accent-orange)' }}
              />
              <div className="flex justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                {RADIUS_OPTIONS.map((r) => <span key={r}>{r}</span>)}
              </div>
            </>
          )}
        </div>
      </AccordionSection>

      {/* Price */}
      <AccordionSection title={t('filterPrice')}>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder={t('minPrice')}
            style={{ ...inputStyle, width: '50%' }}
            min={0}
          />
          <span style={{ color: 'var(--text-secondary)' }}>–</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder={t('maxPrice')}
            style={{ ...inputStyle, width: '50%' }}
            min={0}
          />
        </div>
      </AccordionSection>

      {/* Rating */}
      <AccordionSection title={t('filterRating')}>
        <div className="flex gap-2 flex-wrap">
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className="rounded-full px-3 py-1.5 text-sm font-semibold transition-all"
              style={
                minRating === r
                  ? { backgroundColor: 'var(--accent-orange)', color: 'white' }
                  : { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-secondary)', border: '1px solid var(--divider)' }
              }
            >
              {r === 0 ? t('anyRating') : `${r}★+`}
            </button>
          ))}
        </div>
      </AccordionSection>

      {/* Sort */}
      <AccordionSection title={t('filterSort')} defaultOpen>
        <div className="flex flex-col gap-1.5">
          {SORT_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-1">
              <input
                type="radio"
                name="sort"
                checked={sort === opt.value}
                onChange={() => setSort(opt.value)}
                style={{ accentColor: 'var(--accent-orange)' }}
              />
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{t(opt.labelKey)}</span>
            </label>
          ))}
        </div>
      </AccordionSection>

      {/* Actions */}
      <div className="mt-5 flex gap-2 border-t pt-4" style={{ borderColor: 'var(--divider)' }}>
        <button
          onClick={reset}
          className="flex-1 rounded-lg border py-2.5 text-sm font-bold transition-opacity hover:opacity-80"
          style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--divider)', color: 'var(--text-secondary)' }}
        >
          {t('resetFilters')}
        </button>
        <button
          onClick={apply}
          className="flex-1 rounded-lg py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          {t('applyFilters')}
        </button>
      </div>
    </aside>
  );
}

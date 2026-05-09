'use client';

import { useState, useMemo, useEffect } from 'react';
import { Search, Mail, Phone, ChevronDown, HelpCircle } from 'lucide-react';

type FaqItem = { q: string; a: string };
type FaqCategory = { id: string; label: string; items: FaqItem[] };

type Copy = {
  title: string;
  hero: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  sectionsLabel: string;
  searchPlaceholder: string;
  supportTitle: string;
  supportText: string;
  contactUs: string;
  contactEmail: string;
  contactPhone: string;
  noResultsTitle: string;
  noResultsText: string;
  takeaways: string;
  searchResultsLabel: string;
};

export function FaqAccordion({
  categories,
  copy,
  locale,
}: {
  categories: FaqCategory[];
  locale: string;
  copy: Copy;
}) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? '');

  const toggle = (key: string) => setOpenItem((prev) => (prev === key ? null : key));

  useEffect(() => {
    if (search) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    categories.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [categories, search]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    return categories.flatMap((cat) =>
      cat.items
        .filter(
          (item) =>
            item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
        )
        .map((item, i) => ({ ...item, key: `${cat.id}-${i}` }))
    );
  }, [search, categories]);

  return (
    <div className="flex gap-0 items-start">

      {/* ── Left sidebar — minimal sections nav ── */}
      <aside
        className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 sticky top-6 py-4 pr-6"
      >
        <p
          className="text-[10px] font-black uppercase tracking-[0.18em] mb-4 px-1"
          style={{ color: 'var(--text-secondary)' }}
        >
          {copy.sectionsLabel}
        </p>

        {/* Search */}
        <div className="relative mb-5">
          <Search
            size={13}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-secondary)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpenItem(null); }}
            placeholder={copy.searchPlaceholder}
            className="w-full rounded-lg pl-8 pr-3 text-[12.5px] outline-none"
            style={{
              height: 34,
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--divider)',
              transition: 'border-color 0.15s, box-shadow 0.15s',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-orange)';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(245,130,32,0.12)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'var(--divider)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Category nav — continuous left rail with active accent */}
        <nav aria-label={copy.sectionsLabel}>
          <ul
            className="flex flex-col"
            style={{ borderLeft: '1px solid var(--divider)' }}
          >
            {categories.map((cat) => {
              const isActive = !search && cat.id === activeId;
              return (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    onClick={(e) => handleNavClick(e, cat.id)}
                    aria-current={isActive ? 'true' : undefined}
                    data-active={isActive || undefined}
                    className="faq-nav-item group relative -ml-px flex items-center gap-2 py-2 pl-4 pr-2 text-[12.5px] transition-colors"
                    style={{
                      color: isActive ? 'var(--accent-orange)' : 'var(--text-secondary)',
                      borderLeft: `2px solid ${isActive ? 'var(--accent-orange)' : 'transparent'}`,
                      fontWeight: isActive ? 700 : 500,
                    }}
                  >
                    <span className="leading-snug">{cat.label}</span>
                    <span
                      className="ml-auto text-[10.5px] font-semibold tabular-nums px-1.5 py-px rounded-md transition-colors"
                      style={{
                        color: isActive ? 'var(--accent-orange)' : 'var(--text-secondary)',
                        backgroundColor: isActive
                          ? 'var(--accent-orange-soft)'
                          : 'var(--bg-surface)',
                        border: `1px solid ${isActive ? 'rgba(245,130,32,0.35)' : 'var(--divider)'}`,
                      }}
                    >
                      {String(cat.items.length).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Support — minimal block */}
        <div
          className="mt-7 pt-5 flex flex-col gap-2.5"
          style={{ borderTop: '1px solid var(--divider)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: 'var(--accent-orange-soft)',
                border: '1px solid rgba(245,130,32,0.18)',
              }}
            >
              <HelpCircle size={12} style={{ color: 'var(--accent-orange)' }} />
            </span>
            <p className="text-[12.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              {copy.supportTitle}
            </p>
          </div>
          <p className="text-[11.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {copy.supportText}
          </p>
          <a
            href={`mailto:${copy.contactEmail}`}
            className="flex items-center gap-2 text-[11.5px] transition-opacity hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Mail size={11} style={{ color: 'var(--accent-orange)' }} />
            <span>{copy.contactEmail}</span>
          </a>
          <a
            href={`tel:${copy.contactPhone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-[11.5px] transition-opacity hover:opacity-75"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Phone size={11} style={{ color: 'var(--accent-orange)' }} />
            <span>{copy.contactPhone}</span>
          </a>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 min-w-0 lg:pl-10 lg:border-l" style={{ borderColor: 'var(--divider)' }}>

        {/* Breadcrumb */}
        <div
          className="flex items-center gap-1.5 text-[12.5px] mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          <a
            href={`/${locale}`}
            className="font-semibold transition-opacity hover:opacity-80"
            style={{ color: 'var(--accent-orange)' }}
          >
            {copy.breadcrumbHome}
          </a>
          <ChevronDown size={12} style={{ transform: 'rotate(-90deg)', opacity: 0.5 }} />
          <span style={{ color: 'var(--text-primary)' }}>{copy.breadcrumbCurrent}</span>
        </div>

        {/* Page heading — minimal */}
        <header className="mb-12">
          <h1
            className="text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] font-black leading-[1.05] tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {copy.title}
          </h1>
          <p
            className="mt-4 text-[14px] leading-relaxed max-w-2xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            {copy.hero}
          </p>
        </header>

        {/* Mobile search */}
        <div className="lg:hidden relative mb-6">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-secondary)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpenItem(null); }}
            placeholder={copy.searchPlaceholder}
            className="w-full rounded-lg pl-9 pr-3 text-[13px] outline-none"
            style={{
              height: 40,
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--divider)',
            }}
          />
        </div>

        {/* Content: search results OR grouped categories */}
        {searchResults !== null ? (
          <SearchResults
            results={searchResults}
            label={copy.searchResultsLabel}
            openItem={openItem}
            toggle={toggle}
            noResultsTitle={copy.noResultsTitle}
            noResultsText={copy.noResultsText}
            searchTerm={search}
            onClearSearch={() => setSearch('')}
            firstCategoryId={categories[0]?.id ?? ''}
          />
        ) : (
          <div className="flex flex-col gap-12">
            {categories.map((cat) => (
              <CategoryGroup
                key={cat.id}
                category={cat}
                openItem={openItem}
                toggle={toggle}
              />
            ))}
          </div>
        )}
      </main>

      <style>{`
        html { scroll-behavior: smooth; }

        .faq-nav-item:not([data-active]):hover {
          color: var(--text-primary) !important;
          border-left-color: rgba(245,130,32,0.5) !important;
          background-color: rgba(245,130,32,0.05);
        }
        .faq-nav-item:not([data-active]):hover > span:last-child {
          border-color: rgba(245,130,32,0.35) !important;
          color: var(--accent-orange) !important;
          background-color: var(--accent-orange-soft) !important;
        }
        .faq-nav-item[data-active] > span:last-child {
          background-color: var(--accent-orange-soft) !important;
        }

        .faq-row {
          transition: padding 0.2s ease;
        }
      `}</style>
    </div>
  );
}

/* ── Category group ── */
function CategoryGroup({
  category,
  openItem,
  toggle,
}: {
  category: FaqCategory;
  openItem: string | null;
  toggle: (key: string) => void;
}) {
  return (
    <section id={category.id} className="scroll-mt-20">
      <h2
        className="text-[1.5rem] sm:text-[1.75rem] font-black tracking-tight mb-3"
        style={{ color: 'var(--text-primary)' }}
      >
        {category.label}
      </h2>

      <div className="flex flex-col">
        {category.items.map((item, idx) => {
          const key = `${category.id}-${idx}`;
          const isOpen = openItem === key;
          return (
            <FaqRow
              key={key}
              q={item.q}
              a={item.a}
              isOpen={isOpen}
              onToggle={() => toggle(key)}
            />
          );
        })}
      </div>
    </section>
  );
}

/* ── Search results ── */
function SearchResults({
  results,
  label,
  openItem,
  toggle,
  noResultsTitle,
  noResultsText,
  searchTerm,
  onClearSearch,
  firstCategoryId,
}: {
  results: (FaqItem & { key: string })[];
  label: string;
  openItem: string | null;
  toggle: (key: string) => void;
  noResultsTitle: string;
  noResultsText: string;
  searchTerm: string;
  onClearSearch: () => void;
  firstCategoryId: string;
}) {
  if (results.length === 0) {
    return <NoResults
      title={noResultsTitle}
      text={noResultsText}
      term={searchTerm}
      onClear={onClearSearch}
      browseId={firstCategoryId}
    />;
  }

  return (
    <section>
      <h2
        className="text-[1.5rem] font-black tracking-tight mb-3"
        style={{ color: 'var(--text-primary)' }}
      >
        {label}
      </h2>
      <div className="flex flex-col">
        {results.map((item) => (
          <FaqRow
            key={item.key}
            q={item.q}
            a={item.a}
            isOpen={openItem === item.key}
            onToggle={() => toggle(item.key)}
          />
        ))}
      </div>
    </section>
  );
}

/* ── No results — editorial empty state ── */
function NoResults({
  title,
  text,
  term,
  onClear,
  browseId,
}: {
  title: string;
  text: string;
  term: string;
  onClear: () => void;
  browseId: string;
}) {
  const trimmed = term.trim();

  return (
    <div className="relative py-14 sm:py-20 overflow-hidden">
      {/* Decorative oversized mark */}
      <div
        aria-hidden="true"
        className="select-none pointer-events-none absolute inset-0 flex items-center justify-end pr-4"
      >
        <span
          className="font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(160px, 26vw, 280px)',
            color: 'var(--text-primary)',
            opacity: 0.04,
            letterSpacing: '-0.07em',
          }}
        >
          0
        </span>
      </div>

      {/* Foreground content */}
      <div className="relative flex items-start gap-5 sm:gap-6 max-w-2xl">
        {/* Vertical accent bar */}
        <span aria-hidden="true" className="shrink-0 mt-1.5">
          <span
            className="block w-[3px] h-14 rounded-full"
            style={{
              background:
                'linear-gradient(to bottom, var(--accent-orange), rgba(245,130,32,0))',
            }}
          />
        </span>

        <div className="min-w-0 flex-1">
          <p
            className="text-[10px] font-black uppercase tracking-[0.22em] mb-2.5"
            style={{ color: 'var(--accent-orange)' }}
          >
            {title}
          </p>

          <h3
            className="text-[1.6rem] sm:text-[2rem] font-black leading-[1.1] tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {trimmed ? (
              <>
                Nothing matched{' '}
                <span
                  className="inline-flex items-baseline px-1.5 rounded-md"
                  style={{
                    backgroundColor: 'var(--accent-orange-soft)',
                    color: 'var(--accent-orange)',
                    border: '1px solid rgba(245,130,32,0.25)',
                  }}
                >
                  {trimmed}
                </span>
              </>
            ) : (
              'Nothing matched your search'
            )}
          </h3>

          <p
            className="mt-3 text-[13.5px] leading-relaxed max-w-md"
            style={{ color: 'var(--text-secondary)' }}
          >
            {text}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold rounded-full transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-orange)', color: '#fff' }}
            >
              Clear search
            </button>
            {browseId && (
              <a
                href={`#${browseId}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold rounded-full transition-colors"
                style={{
                  border: '1px solid var(--divider)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(245,130,32,0.45)';
                  e.currentTarget.style.color = 'var(--accent-orange)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--divider)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
              >
                Browse all questions
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Single FAQ row ── */
function FaqRow({
  q,
  a,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="faq-row"
      style={{ borderBottom: '1px solid var(--divider)' }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-4 text-left py-5 transition-colors"
      >
        <span
          className="text-[15px] sm:text-[16px] font-bold leading-snug transition-colors"
          style={{
            color: isOpen ? 'var(--accent-orange)' : 'var(--text-primary)',
          }}
        >
          {q}
        </span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all"
          style={{
            border: `1px solid ${isOpen ? 'var(--accent-orange)' : 'var(--divider)'}`,
            backgroundColor: isOpen ? 'var(--accent-orange-soft)' : 'transparent',
            color: isOpen ? 'var(--accent-orange)' : 'var(--text-secondary)',
          }}
        >
          <ChevronDown
            size={14}
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform 0.25s ease',
            }}
          />
        </span>
      </button>

      <div
        className="grid transition-all duration-300 ease-out"
        style={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="overflow-hidden">
          <p
            className="text-[13.5px] leading-relaxed pb-5 pr-10 max-w-3xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

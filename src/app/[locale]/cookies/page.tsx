import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  Cookie,
  HelpCircle,
  Layers,
  ListChecks,
  ExternalLink,
  Settings2,
  EyeOff,
  RefreshCw,
  Mail,
  Clock,
} from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('cookiesTitle')} | Dawrni`,
    description: t('cookiesMeta'),
    openGraph: { title: `${t('cookiesTitle')} | Dawrni`, description: t('cookiesMeta') },
  };
}

export const revalidate = 86400;

export default async function CookiesPage() {
  const t = await getTranslations('staticPages');

  const sections = [
    {
      id: 'introduction',
      icon: Cookie,
      title: t('cookiesIntroTitle'),
      content: <p className="leading-relaxed">{t('cookiesIntroText')}</p>,
    },
    {
      id: 'what-are-cookies',
      icon: HelpCircle,
      title: t('cookiesWhatTitle'),
      content: <p className="leading-relaxed">{t('cookiesWhatText')}</p>,
    },
    {
      id: 'categories',
      icon: Layers,
      title: t('cookiesCategoriesTitle'),
      content: (
        <div className="flex flex-col gap-5">
          <p className="leading-relaxed">{t('cookiesCategoriesIntro')}</p>
          <SubSection
            title={t('cookiesCategoryNecessaryTitle')}
            text={t('cookiesCategoryNecessaryText')}
          />
          <SubSection
            title={t('cookiesCategoryAnalyticsTitle')}
            text={t('cookiesCategoryAnalyticsText')}
          />
          <SubSection
            title={t('cookiesCategoryMarketingTitle')}
            text={t('cookiesCategoryMarketingText')}
          />
        </div>
      ),
    },
    {
      id: 'list',
      icon: ListChecks,
      title: t('cookiesListTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('cookiesListIntro')}</p>
          <ul className="flex flex-col gap-3">
            {[
              t('cookiesList1'),
              t('cookiesList2'),
              t('cookiesList3'),
              t('cookiesList4'),
              t('cookiesList5'),
            ].map((item, i) => (
              <CodeBulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'third-party',
      icon: ExternalLink,
      title: t('cookiesThirdPartyTitle'),
      content: <p className="leading-relaxed">{t('cookiesThirdPartyText')}</p>,
    },
    {
      id: 'choices',
      icon: Settings2,
      title: t('cookiesChoicesTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('cookiesChoicesText')}</p>
          <ul className="flex flex-col gap-3">
            {[
              t('cookiesChoice1'),
              t('cookiesChoice2'),
              t('cookiesChoice3'),
              t('cookiesChoice4'),
            ].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'do-not-track',
      icon: EyeOff,
      title: t('cookiesDntTitle'),
      content: <p className="leading-relaxed">{t('cookiesDntText')}</p>,
    },
    {
      id: 'changes',
      icon: RefreshCw,
      title: t('cookiesChangesTitle'),
      content: <p className="leading-relaxed">{t('cookiesChangesText')}</p>,
    },
    {
      id: 'contact',
      icon: Mail,
      title: t('cookiesContactTitle'),
      content: (
        <p className="leading-relaxed">
          {t('cookiesContactText')
            .split('privacy@dawrni.de')
            .map((part, i, arr) =>
              i < arr.length - 1 ? (
                <span key={i}>
                  {part}
                  <a
                    href="mailto:privacy@dawrni.de"
                    className="font-semibold hover:underline"
                    style={{ color: 'var(--accent-orange)' }}
                  >
                    privacy@dawrni.de
                  </a>
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
        </p>
      ),
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="flex gap-0 items-start">

          {/* ── Left sidebar — section navigator ── */}
          <aside
            className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 sticky top-6 py-10 pr-4"
            style={{ borderRight: '1px solid var(--divider)' }}
          >
            <p
              className="text-[10px] font-black uppercase tracking-[0.16em] mb-5 px-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('cookiesSidebarLabel')}
            </p>

            <nav aria-label={t('cookiesSidebarLabel')}>
              <ul className="flex flex-col gap-1.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="nav-item group flex items-center gap-3 px-2 py-2 rounded-xl text-[12.5px] transition-all"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--divider)',
                        }}
                      >
                        <s.icon size={14} style={{ color: 'var(--accent-orange)' }} />
                      </span>
                      <span className="font-medium leading-snug">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* ── Main content (full-width — no right TOC) ── */}
          <main className="flex-1 min-w-0 py-10 px-0 sm:px-6 xl:px-10">

            {/* Breadcrumb */}
            <div
              className="flex items-center gap-1.5 text-[12px] mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span style={{ opacity: 0.7 }}>{t('cookiesBreadcrumbHome')}</span>
              <span style={{ opacity: 0.3 }}>/</span>
              <span style={{ color: 'var(--text-primary)' }}>
                {t('cookiesTitle')}
              </span>
            </div>

            {/* Heading */}
            <header className="mb-10 pb-8" style={{ borderBottom: '1px solid var(--divider)' }}>
              <h1
                className="text-[2.25rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('cookiesTitle')}
              </h1>
              <p
                className="mt-3 text-[13px] leading-relaxed max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t('cookiesIntroDescription')}
              </p>
              <div
                className="mt-5 flex items-center gap-2 text-[11.5px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Clock size={12} style={{ opacity: 0.6 }} />
                <span style={{ opacity: 0.85 }}>{t('cookiesEffective')}</span>
              </div>
            </header>

            {/* Sections */}
            <div className="flex flex-col">
              {sections.map((s, i) => (
                <DocSection
                  key={s.id}
                  id={s.id}
                  index={i + 1}
                  icon={s.icon}
                  title={s.title}
                  isLast={i === sections.length - 1}
                >
                  {s.content}
                </DocSection>
              ))}
            </div>

            {/* Footer row */}
            <div
              className="mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              style={{ borderTop: '1px solid var(--divider)' }}
            >
              <p className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                {t('cookiesEffective')}
              </p>
              <a
                href="#"
                className="text-[12.5px] font-semibold transition-opacity hover:opacity-75"
                style={{ color: 'var(--accent-orange)' }}
              >
                ↑ Back to top
              </a>
            </div>
          </main>
        </div>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .nav-item:hover {
          background-color: rgba(245, 130, 32, 0.07);
          color: var(--text-primary);
        }
        .nav-item:hover > span:first-child {
          background-color: var(--accent-orange-soft);
          border-color: rgba(245,130,32,0.3);
        }

        @supports (animation-timeline: view()) {
          .doc-section {
            animation: docSectionReveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 22%;
          }
        }
        @keyframes docSectionReveal {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}

/* ── Numbered DocSection ── */
function DocSection({
  id,
  index,
  icon: Icon,
  title,
  children,
  isLast,
}: {
  id: string;
  index: number;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  isLast: boolean;
}) {
  return (
    <section
      id={id}
      className="doc-section scroll-mt-20 py-8"
      style={!isLast ? { borderBottom: '1px solid var(--divider)' } : undefined}
    >
      <div className="flex items-center gap-3 mb-4">
        <h2
          className="text-[1.2rem] font-black leading-tight flex items-center gap-2"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            style={{ color: 'var(--accent-orange)', fontWeight: 900, lineHeight: 1 }}
            aria-hidden="true"
          >
            #
          </span>
          <span
            className="text-[11px] font-black tabular-nums mr-0.5"
            style={{ color: 'var(--accent-orange)', opacity: 0.55 }}
          >
            {String(index).padStart(2, '0')}.
          </span>
          {title}
        </h2>

        <span
          className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--accent-orange-soft)',
            border: '1px solid rgba(245,130,32,0.18)',
          }}
        >
          <Icon size={12} style={{ color: 'var(--accent-orange)' }} />
        </span>
      </div>

      <div
        className="text-[13.5px] leading-relaxed ml-8"
        style={{ color: 'var(--text-secondary)' }}
      >
        {children}
      </div>
    </section>
  );
}

/* ── Sub-section ── */
function SubSection({ title, text }: { title: string; text: string }) {
  return (
    <div
      className="flex flex-col gap-1.5 pl-4"
      style={{ borderLeft: '2px solid rgba(245,130,32,0.3)' }}
    >
      <h3 className="text-[13px] font-bold" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h3>
      <p className="leading-relaxed">{text}</p>
    </div>
  );
}

/* ── Bullet item ── */
function BulletItem({ text }: { text: string }) {
  return (
    <li className="flex gap-2.5 items-start">
      <span
        className="mt-[5px] w-[6px] h-[6px] rounded-full shrink-0"
        style={{ backgroundColor: 'var(--accent-orange)', opacity: 0.8 }}
        aria-hidden="true"
      />
      <span>{text}</span>
    </li>
  );
}

/* ── Bullet item with the cookie name highlighted (everything before the first " — ") ── */
function CodeBulletItem({ text }: { text: string }) {
  const sep = ' — ';
  const idx = text.indexOf(sep);
  const name = idx === -1 ? null : text.slice(0, idx);
  const rest = idx === -1 ? text : text.slice(idx + sep.length);

  return (
    <li className="flex gap-2.5 items-start">
      <span
        className="mt-[5px] w-[6px] h-[6px] rounded-full shrink-0"
        style={{ backgroundColor: 'var(--accent-orange)', opacity: 0.8 }}
        aria-hidden="true"
      />
      <span>
        {name && (
          <code
            className="rounded px-1.5 py-0.5 text-[12px] font-mono"
            style={{
              backgroundColor: 'var(--accent-orange-soft)',
              color: 'var(--accent-orange)',
              border: '1px solid rgba(245,130,32,0.18)',
            }}
          >
            {name}
          </code>
        )}
        {name ? <> {rest}</> : <>{rest}</>}
      </span>
    </li>
  );
}

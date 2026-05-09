import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  Shield,
  Database,
  Zap,
  Scale,
  Share2,
  Clock,
  UserCheck,
  Cookie,
  Lock,
  Baby,
  RefreshCw,
  Mail,
} from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('privacyTitle')} | Dawrni`,
    description: t('privacyMeta'),
    openGraph: { title: `${t('privacyTitle')} | Dawrni`, description: t('privacyMeta') },
  };
}

export const revalidate = 86400;

export default async function PrivacyPage() {
  const t = await getTranslations('staticPages');

  const sections = [
    {
      id: 'introduction',
      icon: Shield,
      title: t('privacyIntroTitle'),
      content: <p className="leading-relaxed">{t('privacyIntroText')}</p>,
    },
    {
      id: 'collection',
      icon: Database,
      title: t('privacyCollectionTitle'),
      content: (
        <div className="flex flex-col gap-5">
          <SubSection title={t('privacyCollectionAccountTitle')} text={t('privacyCollectionAccountText')} />
          <SubSection title={t('privacyCollectionUsageTitle')} text={t('privacyCollectionUsageText')} />
          <SubSection title={t('privacyCollectionLocationTitle')} text={t('privacyCollectionLocationText')} />
          <SubSection title={t('privacyCollectionTechTitle')} text={t('privacyCollectionTechText')} />
        </div>
      ),
    },
    {
      id: 'usage',
      icon: Zap,
      title: t('privacyUsageTitle'),
      content: (
        <ul className="flex flex-col gap-3">
          {[
            t('privacyUsage1'),
            t('privacyUsage2'),
            t('privacyUsage3'),
            t('privacyUsage4'),
            t('privacyUsage5'),
            t('privacyUsage6'),
            t('privacyUsage7'),
          ].map((item, i) => (
            <BulletItem key={i} text={item} />
          ))}
        </ul>
      ),
    },
    {
      id: 'legal-basis',
      icon: Scale,
      title: t('privacyLegalTitle'),
      content: <p className="leading-relaxed">{t('privacyLegalText')}</p>,
    },
    {
      id: 'sharing',
      icon: Share2,
      title: t('privacySharingTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('privacySharingText')}</p>
          <ul className="flex flex-col gap-3">
            {[t('privacySharing1'), t('privacySharing2'), t('privacySharing3')].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'retention',
      icon: Clock,
      title: t('privacyRetentionTitle'),
      content: <p className="leading-relaxed">{t('privacyRetentionText')}</p>,
    },
    {
      id: 'rights',
      icon: UserCheck,
      title: t('privacyRightsTitle'),
      content: (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">{t('privacyRightsText')}</p>
          <ul className="flex flex-col gap-3">
            {[
              t('privacyRight1'),
              t('privacyRight2'),
              t('privacyRight3'),
              t('privacyRight4'),
              t('privacyRight5'),
              t('privacyRight6'),
              t('privacyRight7'),
              t('privacyRight8'),
            ].map((item, i) => (
              <BulletItem key={i} text={item} />
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'cookies',
      icon: Cookie,
      title: t('privacyCookiesTitle'),
      content: <p className="leading-relaxed">{t('privacyCookiesText')}</p>,
    },
    {
      id: 'security',
      icon: Lock,
      title: t('privacySecurityTitle'),
      content: <p className="leading-relaxed">{t('privacySecurityText')}</p>,
    },
    {
      id: 'children',
      icon: Baby,
      title: t('privacyChildrenTitle'),
      content: <p className="leading-relaxed">{t('privacyChildrenText')}</p>,
    },
    {
      id: 'changes',
      icon: RefreshCw,
      title: t('privacyChangesTitle'),
      content: <p className="leading-relaxed">{t('privacyChangesText')}</p>,
    },
    {
      id: 'contact',
      icon: Mail,
      title: t('privacyContactTitle'),
      content: (
        <p className="leading-relaxed">
          {t('privacyContactText').split('privacy@dawrni.de').map((part, i, arr) =>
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

          {/* ── Left sidebar — rich section navigator ── */}
          <aside
            className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 sticky top-6 py-10 pr-4"
            style={{ borderRight: '1px solid var(--divider)' }}
          >
            <p
              className="text-[10px] font-black uppercase tracking-[0.16em] mb-5 px-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              Sections
            </p>

            <nav aria-label="Page sections">
              <ul className="flex flex-col gap-1.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="nav-item group flex items-center gap-3 px-2 py-2 rounded-xl text-[12.5px] transition-all"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {/* Large coloured icon chip */}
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

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0 py-10 px-6 xl:px-10">

            {/* Breadcrumb */}
            <div
              className="flex items-center gap-1.5 text-[12px] mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span style={{ opacity: 0.7 }}>Legal</span>
              <span style={{ opacity: 0.3 }}>/</span>
              <span style={{ color: 'var(--text-primary)' }}>
                {t('privacyTitle')}
              </span>
            </div>

            {/* Page heading — minimal */}
            <header className="mb-10 pb-8" style={{ borderBottom: '1px solid var(--divider)' }}>
              <h1
                className="text-[2.25rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('privacyTitle')}
              </h1>
              <p
                className="mt-3 text-[13px] leading-relaxed max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                What data Dawrni collects, how it is used, and your rights as a user.
              </p>
              <div
                className="mt-5 flex items-center gap-2 text-[11.5px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Clock size={12} style={{ opacity: 0.6 }} />
                <span style={{ opacity: 0.85 }}>{t('privacyEffective')}</span>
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
                {t('privacyEffective')}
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

          {/* ── Right TOC — minimal timeline style ── */}
          <aside
            className="hidden xl:block w-48 shrink-0 sticky top-6 py-10 pl-6"
            style={{ borderLeft: '1px solid var(--divider)' }}
          >
            <p
              className="text-[10px] font-black uppercase tracking-[0.16em] mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              On this page
            </p>
            <nav aria-label={t('privacyTocLabel')}>
              {/* Vertical timeline line */}
              <div className="relative">
                <div
                  className="absolute left-[5px] top-2 bottom-2 w-px"
                  style={{ backgroundColor: 'var(--divider)' }}
                  aria-hidden="true"
                />
                <ol className="flex flex-col">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="toc-item group flex items-start gap-3 py-[5px] text-[11.5px] leading-snug transition-all"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {/* Timeline dot */}
                        <span
                          className="toc-dot relative z-10 mt-[5px] w-[10px] h-[10px] rounded-full shrink-0 transition-all"
                          style={{
                            backgroundColor: 'var(--bg-primary)',
                            border: '2px solid var(--divider)',
                          }}
                          aria-hidden="true"
                        />
                        <span className="leading-snug group-hover:text-[var(--text-primary)] transition-colors">
                          {s.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          </aside>
        </div>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        /* Left nav — icon flips to filled bg on hover */
        .nav-item:hover {
          background-color: rgba(245, 130, 32, 0.07);
          color: var(--text-primary);
        }
        .nav-item:hover > span:first-child {
          background-color: var(--accent-orange-soft);
          border-color: rgba(245,130,32,0.3);
        }

        /* Right TOC — timeline dot fills on hover */
        .toc-item:hover .toc-dot {
          background-color: var(--accent-orange) !important;
          border-color: var(--accent-orange) !important;
          box-shadow: 0 0 0 3px rgba(245,130,32,0.18);
        }

        /* Scroll-driven fade-up animation */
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

/* ── Docs section ── */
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
      {/* Heading row */}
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

        {/* Icon chip */}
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

      {/* Content */}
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

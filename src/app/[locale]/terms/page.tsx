import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  ScrollText,
  UserPlus,
  KeyRound,
  ShoppingCart,
  Briefcase,
  Ban,
  Copyright,
  CreditCard,
  AlertTriangle,
  LogOut,
  Gavel,
  RefreshCw,
  Mail,
  Clock,
} from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('termsTitle')} | Dawrni`,
    description: t('termsMeta'),
    openGraph: { title: `${t('termsTitle')} | Dawrni`, description: t('termsMeta') },
  };
}

export const revalidate = 86400;

export default async function TermsPage() {
  const t = await getTranslations('staticPages');

  const sections = [
    {
      id: 'introduction',
      icon: ScrollText,
      title: t('termsIntroTitle'),
      content: <p className="leading-relaxed">{t('termsIntroText')}</p>,
    },
    {
      id: 'eligibility',
      icon: UserPlus,
      title: t('termsEligibilityTitle'),
      content: <p className="leading-relaxed">{t('termsEligibilityText')}</p>,
    },
    {
      id: 'account',
      icon: KeyRound,
      title: t('termsAccountTitle'),
      content: <p className="leading-relaxed">{t('termsAccountText')}</p>,
    },
    {
      id: 'client-terms',
      icon: ShoppingCart,
      title: t('termsClientTitle'),
      content: <p className="leading-relaxed">{t('termsClientText')}</p>,
    },
    {
      id: 'provider-terms',
      icon: Briefcase,
      title: t('termsProviderTitle'),
      content: <p className="leading-relaxed">{t('termsProviderText')}</p>,
    },
    {
      id: 'prohibited',
      icon: Ban,
      title: t('termsProhibitedTitle'),
      content: (
        <ul className="flex flex-col gap-2.5">
          {[
            t('termsProhibited1'),
            t('termsProhibited2'),
            t('termsProhibited3'),
            t('termsProhibited4'),
            t('termsProhibited5'),
            t('termsProhibited6'),
          ].map((item, i) => (
            <BulletItem key={i} text={item} accent="error" />
          ))}
        </ul>
      ),
    },
    {
      id: 'ip',
      icon: Copyright,
      title: t('termsIpTitle'),
      content: <p className="leading-relaxed">{t('termsIpText')}</p>,
    },
    {
      id: 'payment',
      icon: CreditCard,
      title: t('termsPaymentTitle'),
      content: <p className="leading-relaxed">{t('termsPaymentText')}</p>,
    },
    {
      id: 'disclaimer',
      icon: AlertTriangle,
      title: t('termsDisclaimerTitle'),
      content: <p className="leading-relaxed">{t('termsDisclaimerText')}</p>,
    },
    {
      id: 'termination',
      icon: LogOut,
      title: t('termsTerminationTitle'),
      content: <p className="leading-relaxed">{t('termsTerminationText')}</p>,
    },
    {
      id: 'governing-law',
      icon: Gavel,
      title: t('termsLawTitle'),
      content: (
        <p className="leading-relaxed">
          {t('termsLawText').split('ec.europa.eu/odr').map((part, i, arr) =>
            i < arr.length - 1 ? (
              <span key={i}>
                {part}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline"
                  style={{ color: 'var(--accent-orange)' }}
                >
                  ec.europa.eu/odr
                </a>
              </span>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </p>
      ),
    },
    {
      id: 'changes',
      icon: RefreshCw,
      title: t('termsChangesTitle'),
      content: <p className="leading-relaxed">{t('termsChangesText')}</p>,
    },
    {
      id: 'contact',
      icon: Mail,
      title: t('termsContactTitle'),
      content: (
        <p className="leading-relaxed">
          {t('termsContactText').split('legal@dawrni.de').map((part, i, arr) =>
            i < arr.length - 1 ? (
              <span key={i}>
                {part}
                <a
                  href="mailto:legal@dawrni.de"
                  className="font-medium hover:underline"
                  style={{ color: 'var(--accent-orange)' }}
                >
                  legal@dawrni.de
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
                      className="terms-nav-item group flex items-center gap-3 px-2 py-2 rounded-xl text-[12.5px] transition-all"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--divider)',
                        }}
                      >
                        <s.icon
                          size={14}
                          style={{
                            color: s.id === 'prohibited'
                              ? 'var(--error)'
                              : 'var(--accent-orange)',
                          }}
                        />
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
                {t('termsTitle')}
              </span>
            </div>

            {/* Page heading — minimal */}
            <header className="mb-10 pb-8" style={{ borderBottom: '1px solid var(--divider)' }}>
              <h1
                className="text-[2.25rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('termsTitle')}
              </h1>
              <p
                className="mt-3 text-[13px] leading-relaxed max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                By using Dawrni, you agree to these Terms of Service. These terms govern your use of
                the platform and form a binding agreement between you and Dawrni GmbH.
              </p>
              <div
                className="mt-5 flex items-center gap-2 text-[11.5px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Clock size={12} style={{ opacity: 0.6 }} />
                <span style={{ opacity: 0.85 }}>{t('termsEffective')}</span>
              </div>
            </header>

            {/* Sections */}
            <div className="flex flex-col">
              {sections.map((s, i) => (
                <TermsSection
                  key={s.id}
                  id={s.id}
                  index={i + 1}
                  icon={s.icon}
                  title={s.title}
                  highlight={s.id === 'prohibited'}
                  isLast={i === sections.length - 1}
                >
                  {s.content}
                </TermsSection>
              ))}
            </div>

            {/* Footer row */}
            <div
              className="mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              style={{ borderTop: '1px solid var(--divider)' }}
            >
              <p className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                {t('termsEffective')}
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
            <nav aria-label={t('termsTocLabel')}>
              <div className="relative">
                <div
                  className="absolute left-[5px] top-2 bottom-2 w-px"
                  style={{ backgroundColor: 'var(--divider)' }}
                  aria-hidden="true"
                />
                <ol className="flex flex-col">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="toc-item group flex items-start gap-3 py-[5px] text-[11.5px] leading-snug transition-all"
                        style={{ color: 'var(--text-secondary)' }}
                      >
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

        .terms-nav-item:hover {
          background-color: rgba(245, 130, 32, 0.07);
          color: var(--text-primary);
        }
        .terms-nav-item:hover > span:first-child {
          background-color: var(--accent-orange-soft);
          border-color: rgba(245,130,32,0.3);
        }

        .toc-item:hover .toc-dot {
          background-color: var(--accent-orange) !important;
          border-color: var(--accent-orange) !important;
          box-shadow: 0 0 0 3px rgba(245,130,32,0.18);
        }

        @supports (animation-timeline: view()) {
          .terms-section {
            animation: termsSectionReveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 22%;
          }
        }
        @keyframes termsSectionReveal {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}

function TermsSection({
  id,
  index,
  icon: Icon,
  title,
  children,
  highlight = false,
  isLast,
}: {
  id: string;
  index: number;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  highlight?: boolean;
  isLast: boolean;
}) {
  return (
    <section
      id={id}
      className="terms-section scroll-mt-20 py-8"
      style={!isLast ? { borderBottom: '1px solid var(--divider)' } : undefined}
    >
      <div className="flex items-center gap-3 mb-4">
        <h2
          className="text-[1.2rem] font-black leading-tight flex items-center gap-2"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            style={{
              color: highlight ? 'var(--error)' : 'var(--accent-orange)',
              fontWeight: 900,
              lineHeight: 1,
            }}
            aria-hidden="true"
          >
            #
          </span>
          <span
            className="text-[11px] font-black tabular-nums mr-0.5"
            style={{
              color: highlight ? 'var(--error)' : 'var(--accent-orange)',
              opacity: 0.55,
            }}
          >
            {String(index).padStart(2, '0')}.
          </span>
          {title}
        </h2>

        <span
          className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
          style={{
            backgroundColor: highlight ? 'rgba(239,68,68,0.1)' : 'var(--accent-orange-soft)',
            border: highlight ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(245,130,32,0.18)',
          }}
        >
          <Icon
            size={12}
            style={{ color: highlight ? 'var(--error)' : 'var(--accent-orange)' }}
          />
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

function BulletItem({ text, accent = 'orange' }: { text: string; accent?: 'orange' | 'error' }) {
  return (
    <li className="flex gap-2.5 items-start">
      <span
        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: accent === 'error' ? 'var(--error)' : 'var(--accent-orange)' }}
        aria-hidden="true"
      />
      <span>{text}</span>
    </li>
  );
}

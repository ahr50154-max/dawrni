import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { FaqAccordion } from './FaqAccordion';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('staticPages');
  return {
    title: `${t('faqTitle')} | Dawrni`,
    description: t('faqMeta'),
    openGraph: { title: `${t('faqTitle')} | Dawrni`, description: t('faqMeta') },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('staticPages');

  const categories = [
    {
      id: 'general',
      label: t('faqCategoryGeneral'),
      items: [
        { q: t('faqQ1'), a: t('faqA1') },
        { q: t('faqQ2'), a: t('faqA2') },
        { q: t('faqQ3'), a: t('faqA3') },
        { q: t('faqQ4'), a: t('faqA4') },
      ],
    },
    {
      id: 'clients',
      label: t('faqCategoryClients'),
      items: [
        { q: t('faqQ5'), a: t('faqA5') },
        { q: t('faqQ6'), a: t('faqA6') },
        { q: t('faqQ7'), a: t('faqA7') },
        { q: t('faqQ8'), a: t('faqA8') },
      ],
    },
    {
      id: 'companies',
      label: t('faqCategoryCompanies'),
      items: [
        { q: t('faqQ9'),  a: t('faqA9') },
        { q: t('faqQ10'), a: t('faqA10') },
        { q: t('faqQ11'), a: t('faqA11') },
        { q: t('faqQ12'), a: t('faqA12') },
      ],
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10 lg:py-14">
        <FaqAccordion
          categories={categories}
          locale={locale}
          copy={{
            title: t('faqTitle'),
            hero: t('faqHero'),
            breadcrumbHome: t('faqBreadcrumbHome'),
            breadcrumbCurrent: t('faqTitle'),
            sectionsLabel: t('faqSectionsLabel'),
            searchPlaceholder: t('faqSearchPlaceholder'),
            supportTitle: t('faqStillNeedHelp'),
            supportText: t('faqSupportText'),
            contactUs: t('faqContactUs'),
            contactEmail: t('contactEmailValue'),
            contactPhone: t('faqSupportPhone'),
            noResultsTitle: t('faqNoResultsTitle'),
            noResultsText: t('faqNoResultsText'),
            takeaways: t('faqTakeaways'),
            searchResultsLabel: t('faqSearchResultsLabel'),
          }}
        />
      </div>
    </div>
  );
}

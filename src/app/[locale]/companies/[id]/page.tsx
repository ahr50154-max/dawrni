import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getCompanyProfile, getCompanyServices, getCompanyReviews } from '@/lib/api/companies.api';
import { CompanyProfileClient } from '@/components/detail/CompanyProfileClient';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const company = await getCompanyProfile(id);
  if (!company) return { title: 'Company — Dawrni' };

  return {
    title: `${company.name} — ${company.category ?? 'Services'} in ${company.city} | Dawrni`,
    description: company.description?.slice(0, 160),
    openGraph: {
      title: company.name,
      description: company.description?.slice(0, 160),
      images: company.logo_url ? [company.logo_url] : [],
    },
  };
}

export default async function CompanyProfilePage({ params, searchParams }: PageProps) {
  const { locale, id } = await params;
  const sp = await searchParams;
  const activeTab = (sp.tab as 'overview' | 'services' | 'reviews' | 'portfolio') ?? 'overview';

  const [company, services, reviews, t] = await Promise.all([
    getCompanyProfile(id),
    getCompanyServices(id),
    getCompanyReviews(id),
    getTranslations({ locale, namespace: 'companyProfile' }),
  ]);

  if (!company) notFound();

  return (
    <CompanyProfileClient
      company={company}
      services={services}
      reviews={reviews}
      initialTab={activeTab}
      t={{
        overview: t('overview'),
        services: t('services'),
        reviews: t('reviews'),
        portfolio: t('portfolio'),
        about: t('about'),
        workingHours: t('workingHours'),
        contact: t('contact'),
        bookNow: t('bookNow'),
        chat: t('chat'),
        certified: t('certified'),
        noServices: t('noServices'),
        noReviews: t('noReviews'),
        noPortfolio: t('noPortfolio'),
      }}
    />
  );
}

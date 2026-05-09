'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Check, ChevronDown, ChevronUp, Loader2, ExternalLink } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface Plan {
  id: string;
  name: string;
  price_monthly: number;
  price_yearly: number;
  features: string[];
  is_popular?: boolean;
}

interface Subscription {
  id: string;
  plan: Plan;
  status: string;
  current_period_end: string;
  stripe_customer_portal_url?: string;
}

export default function CompanySubscriptionPage() {
  const t = useTranslations('companyAuth');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [cancelConfirming, setCancelConfirming] = useState(false);

  const { data: plans = [], isLoading: plansLoading } = useQuery<Plan[]>({
    queryKey: ['subscription-plans'],
    queryFn: async () => {
      const { data } = await apiClient.get('/subscription-plans');
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: subscription, isLoading: subLoading, refetch } = useQuery<Subscription | null>({
    queryKey: ['my-subscription'],
    queryFn: async () => {
      try {
        const { data } = await apiClient.get('/subscriptions/my');
        return data ?? null;
      } catch {
        return null;
      }
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (planId: string) => {
      const { data } = await apiClient.post('/subscriptions/create-checkout', {
        plan_id: planId,
        billing_cycle: billingCycle,
        success_url: `${window.location.origin}/company/dashboard`,
        cancel_url: window.location.href,
      });
      return data as { checkout_url: string };
    },
    onSuccess: ({ checkout_url }) => {
      window.location.href = checkout_url;
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async () => {
      await apiClient.post('/subscriptions/cancel');
    },
    onSuccess: () => {
      setCancelConfirming(false);
      refetch();
    },
  });

  const faqs = [
    { q: t('faqQuestion1'), a: t('faqAnswer1') },
    { q: t('faqQuestion2'), a: t('faqAnswer2') },
    { q: t('faqQuestion3'), a: t('faqAnswer3') },
  ];

  const isActive = subscription?.status === 'active' || subscription?.status === 'trialing';

  if (plansLoading || subLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto flex flex-col gap-12">

        {/* Active subscription management */}
        {isActive && subscription && (
          <div className="rounded-2xl p-6 flex flex-col gap-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: '#22c55e20', color: '#22c55e' }}>
                    {t('subscriptionActive')}
                  </span>
                  <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{subscription.plan.name}</h2>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {t('renewalDate')}: {new Date(subscription.current_period_end).toLocaleDateString()}
                </p>
              </div>
              {subscription.stripe_customer_portal_url && (
                <a
                  href={subscription.stripe_customer_portal_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium hover:underline"
                  style={{ color: 'var(--accent-orange)' }}
                >
                  {t('manageStripe')}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

            {!cancelConfirming ? (
              <button
                type="button"
                onClick={() => setCancelConfirming(true)}
                className="self-start text-sm font-medium hover:underline"
                style={{ color: 'var(--error)' }}
              >
                {t('cancelSubscription')}
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{t('cancelConfirm')}</span>
                <button
                  type="button"
                  onClick={() => cancelMutation.mutate()}
                  disabled={cancelMutation.isPending}
                  className="flex items-center gap-1.5 text-sm font-semibold px-4 py-1.5 rounded-full disabled:opacity-60"
                  style={{ backgroundColor: 'var(--error)', color: 'white' }}
                >
                  {cancelMutation.isPending && <Loader2 size={12} className="animate-spin" />}
                  {t('cancelSubscription')}
                </button>
                <button
                  type="button"
                  onClick={() => setCancelConfirming(false)}
                  className="text-sm font-medium hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {/* cancel = keep subscription */}
                  ✕
                </button>
              </div>
            )}
          </div>
        )}

        {/* No subscription CTA */}
        {!isActive && (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{t('noSubscriptionTitle')}</h1>
            <p className="text-base" style={{ color: 'var(--text-secondary)' }}>{t('choosePlanCta')}</p>
          </div>
        )}

        {/* Billing toggle */}
        <div className="flex justify-center">
          <div className="flex rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className="px-5 py-2.5 text-sm font-medium transition-colors"
              style={{
                backgroundColor: billingCycle === 'monthly' ? 'var(--accent-orange)' : 'transparent',
                color: billingCycle === 'monthly' ? 'white' : 'var(--text-secondary)',
                borderRadius: 10,
              }}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className="px-5 py-2.5 text-sm font-medium transition-colors"
              style={{
                backgroundColor: billingCycle === 'yearly' ? 'var(--accent-orange)' : 'transparent',
                color: billingCycle === 'yearly' ? 'white' : 'var(--text-secondary)',
                borderRadius: 10,
              }}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Plan cards */}
        {plans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const price = billingCycle === 'monthly' ? plan.price_monthly : plan.price_yearly;
              const perLabel = billingCycle === 'monthly' ? t('perMonth') : t('perYear');
              return (
                <div
                  key={plan.id}
                  className="rounded-2xl p-6 flex flex-col gap-4 relative"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: plan.is_popular ? '2px solid var(--accent-orange)' : '1px solid var(--divider)',
                  }}
                >
                  {plan.is_popular && (
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
                    >
                      {t('popular')}
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-3xl font-bold" style={{ color: 'var(--accent-orange)' }}>€{price}</span>
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{perLabel}</span>
                    </div>
                  </div>

                  {Array.isArray(plan.features) && plan.features.length > 0 && (
                    <ul className="flex flex-col gap-2">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          <Check size={14} style={{ color: '#22c55e', flexShrink: 0 }} />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    onClick={() => checkoutMutation.mutate(plan.id)}
                    disabled={checkoutMutation.isPending}
                    className="mt-auto flex items-center justify-center gap-2 font-semibold text-white rounded-full transition-opacity hover:opacity-90 disabled:opacity-60"
                    style={{ height: 48, backgroundColor: plan.is_popular ? 'var(--accent-orange)' : 'var(--bg-surface-alt)', color: plan.is_popular ? 'white' : 'var(--text-primary)' }}
                  >
                    {checkoutMutation.isPending && <Loader2 size={16} className="animate-spin" />}
                    {t('choosePlanCta')}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* FAQ accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <button
                type="button"
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{faq.q}</span>
                {openFaq === i
                  ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                  : <ChevronDown size={16} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                }
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4">
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

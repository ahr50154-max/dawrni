'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/providers/AuthProvider';
import { BookingModal } from './BookingModal';

interface BookNowButtonProps {
  service: {
    id: string;
    title: string;
    company: { name: string; logo_url: string | null };
  };
  className?: string;
  style?: React.CSSProperties;
}

export function BookNowButton({ service, className, style }: BookNowButtonProps) {
  const t = useTranslations('serviceDetail');
  const router = useRouter();
  const { user, accountType, isLoading } = useAuth();
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    if (isLoading) return;
    if (!user) {
      router.push(`/auth/login?redirect=/services/${service.id}`);
      return;
    }
    if (accountType === 'company') {
      router.push(`/services/${service.id}`);
      return;
    }
    setOpen(true);
  };

  return (
    <>
      <button type="button" onClick={handleClick} className={className} style={style}>
        {t('bookNow')}
      </button>
      <BookingModal service={service} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

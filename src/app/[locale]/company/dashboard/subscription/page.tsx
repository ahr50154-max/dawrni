'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function CompanyDashboardSubscriptionPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/company/subscription');
  }, [router]);

  return (
    <div className="flex items-center justify-center py-20">
      <Loader2 size={28} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
    </div>
  );
}

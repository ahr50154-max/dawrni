'use client';

import { useEffect } from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.dataset.authPage = 'true';
    return () => { delete document.body.dataset.authPage; };
  }, []);
  return <>{children}</>;
}

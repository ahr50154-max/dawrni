'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Bell } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { useAuth } from '@/providers/AuthProvider';

interface DashboardHeaderProps {
  onOpenSidebar: () => void;
}

export function DashboardHeader({ onOpenSidebar }: DashboardHeaderProps) {
  const t = useTranslations('dashboard');
  const pathname = usePathname();
  const locale = useLocale();
  const { user } = useAuth();

  // Simple breadcrumb from pathname
  const segments = pathname.split('/').filter(Boolean);
  const last = segments[segments.length - 1];
  const label = last === 'dashboard' ? t('overview') : last?.charAt(0).toUpperCase() + (last?.slice(1) ?? '');

  return (
    <header
      className="sticky top-0 z-30 flex items-center gap-3 px-4 h-16 border-b"
      style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--divider)' }}
    >
      {/* Mobile hamburger */}
      <button
        onClick={onOpenSidebar}
        aria-label="Open sidebar"
        className="lg:hidden p-2 rounded-lg"
        style={{ color: 'var(--text-secondary)' }}
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <p className="text-sm font-semibold flex-1" style={{ color: 'var(--text-primary)' }}>
        {label}
      </p>

      <div className="flex items-center gap-2">
        <LanguageToggle currentLocale={locale} />
        <Link href="/dashboard/notifications" aria-label={t('notifications')}>
          <Bell size={20} style={{ color: 'var(--text-secondary)' }} />
        </Link>
        {user && (
          <Link href="/dashboard/profile" aria-label="Profile">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
            >
              {(user.user_metadata?.full_name ?? user.email ?? 'U')[0].toUpperCase()}
            </div>
          </Link>
        )}
      </div>
    </header>
  );
}

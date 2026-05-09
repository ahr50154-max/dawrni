import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface LoadingSpinnerProps {
  variant?: 'inline' | 'section';
  label?: string;
}

export function LoadingSpinner({ variant = 'section', label }: LoadingSpinnerProps) {
  const t = useTranslations('loadingSpinner');
  const ariaLabel = label ?? t('ariaLabel');

  if (variant === 'inline') {
    return (
      <Loader2
        size={16}
        className="animate-spin"
        aria-label={ariaLabel}
        style={{ color: 'var(--accent-orange)' }}
      />
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-16"
      aria-label={ariaLabel}
      role="status"
    >
      <Loader2 size={40} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
      {label && (
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </p>
      )}
    </div>
  );
}

import { useTranslations } from 'next-intl';

interface EmptyStateProps {
  title?: string;
  body?: string;
  cta?: { label: string; onClick: () => void };
  illustration?: React.ReactNode;
}

export function EmptyState({ title, body, cta, illustration }: EmptyStateProps) {
  const t = useTranslations('emptyState');

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 px-4 text-center">
      {illustration && <div className="mb-2">{illustration}</div>}
      {!illustration && (
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
          style={{ backgroundColor: 'var(--bg-surface-alt)' }}
        >
          📭
        </div>
      )}
      <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
        {title ?? t('defaultTitle')}
      </h3>
      <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
        {body ?? t('defaultBody')}
      </p>
      {cta && (
        <button
          onClick={cta.onClick}
          className="mt-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          {cta.label}
        </button>
      )}
    </div>
  );
}

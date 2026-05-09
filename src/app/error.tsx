'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <p style={{ color: 'var(--error)' }} className="text-6xl font-bold">
        500
      </p>
      <h1 className="text-2xl font-semibold">Etwas ist schiefgelaufen</h1>
      <p style={{ color: 'var(--text-secondary)' }} className="text-center max-w-sm">
        Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.
      </p>
      <button
        onClick={reset}
        className="px-6 py-3 rounded-lg font-medium text-white transition-colors"
        style={{ backgroundColor: 'var(--accent-orange)' }}
      >
        Erneut versuchen
      </button>
    </div>
  );
}

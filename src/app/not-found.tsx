import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <p style={{ color: 'var(--accent-orange)' }} className="text-6xl font-bold">
        404
      </p>
      <h1 className="text-2xl font-semibold">Seite nicht gefunden</h1>
      <p style={{ color: 'var(--text-secondary)' }} className="text-center max-w-sm">
        Die gesuchte Seite existiert nicht oder wurde verschoben.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-lg font-medium text-white transition-colors"
        style={{ backgroundColor: 'var(--accent-orange)' }}
      >
        Zur Startseite
      </Link>
    </div>
  );
}

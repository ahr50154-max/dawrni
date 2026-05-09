export function SkeletonCard() {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl"
      style={{ backgroundColor: 'var(--bg-surface)' }}
      aria-hidden="true"
    >
      {/* Cover */}
      <div className="aspect-video w-full skeleton" />

      {/* Content */}
      <div className="flex flex-col gap-3 p-4">
        <div className="h-4 rounded skeleton w-3/4" />
        <div className="h-3 rounded skeleton w-1/2" />
        <div className="h-3 rounded skeleton w-1/3" />
        <div className="h-4 rounded skeleton w-1/4 mt-1" />
      </div>

      <style>{`
        .skeleton {
          background: linear-gradient(
            90deg,
            var(--bg-surface-alt) 0%,
            var(--bg-primary) 50%,
            var(--bg-surface-alt) 100%
          );
          background-size: 400% 100%;
          animation: shimmer 1.5s ease infinite;
        }
        @keyframes shimmer {
          0%   { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
    </div>
  );
}

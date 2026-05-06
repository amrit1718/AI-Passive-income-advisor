export default function Skeleton({ className = '', lines = 1, height = 'h-4' }) {
  if (lines === 1) return <div className={`skeleton ${height} ${className}`} />;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`skeleton ${height}`}
          style={{ width: i === lines - 1 && lines > 1 ? '65%' : '100%' }} />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="skeleton h-9 w-9 rounded-xl" />
        <div className="flex-1">
          <div className="skeleton h-3.5 w-3/4 mb-2 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
        <div className="skeleton h-7 w-14 rounded-full" />
      </div>
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-5/6 rounded" />
      <div className="skeleton h-3 w-4/6 rounded" />
      <div className="flex gap-2 mt-1">
        <div className="skeleton h-5 w-16 rounded-full" />
        <div className="skeleton h-5 w-20 rounded-full" />
      </div>
    </div>
  );
}

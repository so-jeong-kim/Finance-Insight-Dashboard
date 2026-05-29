export default function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-wsj-border/40 rounded-sm ${className}`}
    />
  );
}

export function ChartSkeleton() {
  return (
    <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
      <Skeleton className="h-5 w-32 mb-4" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
      <Skeleton className="h-3 w-20 mb-3" />
      <Skeleton className="h-8 w-28" />
    </div>
  );
}

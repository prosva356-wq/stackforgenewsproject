export default function LoadingSkeleton({ count = 3, variant = 'card' }) {
  if (variant === 'hero') {
    return (
      <div className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 h-80 w-full" />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="h-40 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      ))}
    </div>
  )
}
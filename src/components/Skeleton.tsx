"use client";

export default function Skeleton() {
  return (
    <div className="space-y-6">
      {/* Hero Skeleton */}
      <div className="relative overflow-hidden rounded-3xl bg-[var(--color-bg-tertiary)] px-8 py-10">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--color-bg-card)]/20" />

        <div className="relative z-10 space-y-4">
          <div className="h-4 w-24 rounded-lg animate-shimmer" />
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <div className="h-8 w-40 rounded-lg animate-shimmer" />
              <div className="h-5 w-32 rounded-lg animate-shimmer" />
            </div>
            <div className="h-16 w-16 rounded-2xl animate-shimmer" />
          </div>
          <div className="mt-6 flex items-end gap-2">
            <div className="h-16 w-28 rounded-lg animate-shimmer" />
            <div className="h-8 w-8 rounded-lg animate-shimmer mb-2" />
          </div>
        </div>
      </div>

      {/* Details Skeleton */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl animate-shimmer" />
            <div className="space-y-2">
              <div className="h-3 w-16 rounded animate-shimmer" />
              <div className="h-6 w-12 rounded animate-shimmer" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl animate-shimmer" />
            <div className="space-y-2">
              <div className="h-3 w-16 rounded animate-shimmer" />
              <div className="h-6 w-16 rounded animate-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ForecastSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="h-5 w-12 rounded animate-shimmer" />
              <div className="h-4 w-16 rounded animate-shimmer" />
            </div>
            <div className="flex justify-center py-2">
              <div className="h-10 w-10 rounded-xl animate-shimmer" />
            </div>
            <div className="flex justify-center">
              <div className="h-7 w-14 rounded animate-shimmer" />
            </div>
            <div className="flex justify-center">
              <div className="h-4 w-16 rounded animate-shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

"use client";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      {/* Illustration */}
      <div className="relative mb-8">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 
                        rounded-full blur-3xl"
        />
        <div
          className="relative flex h-32 w-32 items-center justify-center rounded-full 
                        bg-[var(--color-bg-card)] border border-[var(--color-border)] shadow-xl"
        >
          <svg
            className="h-16 w-16 text-[var(--color-text-tertiary)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
            />
          </svg>
        </div>
      </div>

      {/* Text content */}
      <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
        What&apos;s the weather like?
      </h2>
      <p className="text-[var(--color-text-secondary)] text-center max-w-md mb-8">
        Search for any city to get the current weather conditions and a 5-day
        forecast, or use your location for instant results.
      </p>

      {/* Feature hints */}
      <div className="flex flex-wrap justify-center gap-4">
        <div
          className="flex items-center gap-2 rounded-full bg-[var(--color-bg-card)] 
                        border border-[var(--color-border)] px-4 py-2 text-sm 
                        text-[var(--color-text-secondary)]"
        >
          <svg
            className="h-4 w-4 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          Search by city
        </div>
        <div
          className="flex items-center gap-2 rounded-full bg-[var(--color-bg-card)] 
                        border border-[var(--color-border)] px-4 py-2 text-sm 
                        text-[var(--color-text-secondary)]"
        >
          <svg
            className="h-4 w-4 text-emerald-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
          </svg>
          Use location
        </div>
        <div
          className="flex items-center gap-2 rounded-full bg-[var(--color-bg-card)] 
                        border border-[var(--color-border)] px-4 py-2 text-sm 
                        text-[var(--color-text-secondary)]"
        >
          <svg
            className="h-4 w-4 text-amber-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
            />
          </svg>
          Toggle theme
        </div>
      </div>
    </div>
  );
}

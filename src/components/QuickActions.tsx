"use client";

interface QuickActionsProps {
  onLocationClick: () => void;
  locationLoading: boolean;
  locationError: string | null;
  unit: "metric" | "imperial";
  onUnitToggle: () => void;
}

export default function QuickActions({
  onLocationClick,
  locationLoading,
  locationError,
  unit,
  onUnitToggle,
}: QuickActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Location Button */}
      <button
        onClick={onLocationClick}
        disabled={locationLoading}
        className="group flex items-center gap-2 rounded-xl border border-[var(--color-border)] 
                   bg-[var(--color-bg-card)] px-4 py-2.5 text-sm font-medium
                   text-[var(--color-text-secondary)] transition-all duration-300
                   hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-bg-card-hover)]
                   hover:text-[var(--color-accent)] hover:shadow-md
                   disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {locationLoading ? (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        )}
        <span>{locationLoading ? "Detecting..." : "Use my location"}</span>
      </button>

      {/* Unit Toggle */}
      <div
        className="flex items-center rounded-xl border border-[var(--color-border)] 
                      bg-[var(--color-bg-card)] p-1"
      >
        <button
          onClick={() => unit === "imperial" && onUnitToggle()}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200
            ${
              unit === "metric"
                ? "bg-[var(--color-accent)] text-white shadow-sm"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
        >
          °C
        </button>
        <button
          onClick={() => unit === "metric" && onUnitToggle()}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200
            ${
              unit === "imperial"
                ? "bg-[var(--color-accent)] text-white shadow-sm"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
        >
          °F
        </button>
      </div>

      {/* Location Error */}
      {locationError && (
        <div
          className="flex items-center gap-2 rounded-xl bg-red-500/10 px-3 py-2 
                        text-sm text-red-500 animate-fade-in"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{locationError}</span>
        </div>
      )}
    </div>
  );
}

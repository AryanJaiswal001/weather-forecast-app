"use client";

import { useState, useCallback } from "react";

interface SearchControlsProps {
  onSearch: (city: string) => void;
  onLocationClick: () => void;
  locationLoading: boolean;
  locationError: string | null;
  unit: "metric" | "imperial";
  onUnitToggle: () => void;
}

export default function SearchControls({
  onSearch,
  onLocationClick,
  locationLoading,
  locationError,
  unit,
  onUnitToggle,
}: SearchControlsProps) {
  const [city, setCity] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = useCallback(() => {
    if (city.trim()) {
      onSearch(city.trim());
    }
  }, [city, onSearch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-5">
        {/* Search Input + Button */}
        <div
          className={`flex items-center gap-4 w-full rounded-xl border bg-[var(--color-bg-card)] 
                      px-5 py-3.5 transition-all duration-300 ${
                        isFocused
                          ? "border-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/10"
                          : "border-[var(--color-border)] hover:border-[var(--color-text-tertiary)]"
                      }`}
        >
          <svg
            className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
              isFocused
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-text-tertiary)]"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Search for a city..."
            className="flex-1 min-w-0 bg-transparent text-base text-[var(--color-text-primary)] 
                       placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
          />

          {city && (
            <button
              onClick={() => setCity("")}
              className="shrink-0 rounded-full p-1.5 text-[var(--color-text-tertiary)] 
                         hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-secondary)]
                         transition-colors duration-200"
              aria-label="Clear search"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}

          <button
            onClick={handleSubmit}
            disabled={!city.trim()}
            className="shrink-0 rounded-lg bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-white 
                       min-h-[44px] transition-all duration-300 hover:bg-[var(--color-accent-hover)] hover:shadow-lg
                       disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            Search
          </button>
        </div>

        {/* Secondary Actions - Location + Unit Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full">
          <button
            onClick={onLocationClick}
            disabled={locationLoading}
            className="group flex items-center justify-center gap-2.5 rounded-lg border border-[var(--color-border)] 
                       bg-[var(--color-bg-card)] px-5 py-2.5 text-sm font-medium whitespace-nowrap
                       min-h-[44px] text-[var(--color-text-secondary)] transition-all duration-300
                       hover:border-[var(--color-accent)] hover:bg-[var(--color-bg-card-hover)]
                       hover:text-[var(--color-accent)] hover:shadow-md
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {locationLoading ? (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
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
                className="h-4 w-4"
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

          <div className="flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] p-1">
            <button
              onClick={() => unit === "imperial" && onUnitToggle()}
              className={`rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap min-h-[36px]
                ${
                  unit === "metric"
                    ? "bg-[var(--color-accent)] text-white shadow-sm"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]"
                }`}
            >
              °C
            </button>
            <button
              onClick={() => unit === "metric" && onUnitToggle()}
              className={`rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap min-h-[36px]
                ${
                  unit === "imperial"
                    ? "bg-[var(--color-accent)] text-white shadow-sm"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]"
                }`}
            >
              °F
            </button>
          </div>
        </div>

        {/* Location Error - Separate Row */}
        {locationError && (
          <div className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">
            <svg
              className="h-4 w-4 shrink-0"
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
    </div>
  );
}

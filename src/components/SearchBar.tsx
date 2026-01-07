"use client";

import { useState, useCallback } from "react";

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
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
    <div className="relative w-full">
      <div
        className={`flex min-h-16 items-center gap-2 rounded-2xl border bg-[var(--color-bg-card)] 
                    px-4 py-3 transition-all duration-300 ${
                      isFocused
                        ? "border-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/10"
                        : "border-[var(--color-border)] hover:border-[var(--color-text-tertiary)]"
                    }`}
      >
        {/* Search icon */}
        <svg
          className={`h-5 w-5 transition-colors duration-200 ${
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
          className="flex-1 bg-transparent text-[var(--color-text-primary)] 
                     placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
        />

        {city && (
          <button
            onClick={() => setCity("")}
            className="rounded-full p-1 text-[var(--color-text-tertiary)] 
                       hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-secondary)]
                       transition-colors duration-200"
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
          className="ml-2 rounded-xl bg-[var(--color-accent)] px-5 py-2 font-medium text-white 
                     transition-all duration-300 hover:bg-[var(--color-accent-hover)] 
                     hover:shadow-lg hover:shadow-[var(--color-accent)]/25
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none
                     active:scale-95"
        >
          Search
        </button>
      </div>
    </div>
  );
}

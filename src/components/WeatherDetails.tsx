"use client";

import type { CurrentWeatherResponse } from "@/src/types/weather";

interface WeatherDetailsProps {
  weather: CurrentWeatherResponse;
  unit?: "metric" | "imperial";
}

export default function WeatherDetails({
  weather,
  unit = "metric",
}: WeatherDetailsProps) {
  return (
    <div className="grid grid-cols-2 gap-6 mt-6">
      {/* Humidity Card */}
      <div
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] 
                   p-6 transition-all duration-200 hover:border-[var(--color-accent)]"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
            <svg
              className="h-6 w-6 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3c-1.2 0-3.4 3.7-3.4 6.8 0 1.8 1.5 3.2 3.4 3.2s3.4-1.4 3.4-3.2C15.4 6.7 13.2 3 12 3z"
              />
            </svg>
          </div>
          <div>
            <p className="text-[var(--color-text-tertiary)] text-sm">
              Humidity
            </p>
            <p className="text-[var(--color-text-primary)] text-2xl font-semibold">
              {weather.main.humidity}%
            </p>
          </div>
        </div>
      </div>

      {/* Wind Speed Card */}
      <div
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] 
                   p-6 transition-all duration-200 hover:border-[var(--color-accent)]"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
            <svg
              className="h-6 w-6 text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2"
              />
            </svg>
          </div>
          <div>
            <p className="text-[var(--color-text-tertiary)] text-sm">
              Wind Speed
            </p>
            <p className="text-[var(--color-text-primary)] text-2xl font-semibold">
              {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

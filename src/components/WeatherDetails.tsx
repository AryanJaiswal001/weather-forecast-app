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
    <div className="grid grid-cols-2 gap-4">
      {/* Humidity Card */}
      <div
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] 
                   p-5 transition-colors hover:bg-[var(--color-bg-card-hover)]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
              />
            </svg>
          </div>
          <div>
            <p className="text-[var(--color-text-tertiary)] text-sm">
              Humidity
            </p>
            <p className="text-[var(--color-text-primary)] text-xl font-semibold">
              {weather.main.humidity}%
            </p>
          </div>
        </div>
      </div>

      {/* Wind Speed Card */}
      <div
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] 
                   p-5 transition-colors hover:bg-[var(--color-bg-card-hover)]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
          <div>
            <p className="text-[var(--color-text-tertiary)] text-sm">
              Wind Speed
            </p>
            <p className="text-[var(--color-text-primary)] text-xl font-semibold">
              {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

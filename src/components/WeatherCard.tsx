"use client";

import type { CurrentWeatherResponse } from "@/src/types/weather";
import { getWeatherIcon, getGreeting } from "@/src/utils/weatherHelpers";

interface WeatherCardProps {
  weather: CurrentWeatherResponse;
  unit?: "metric" | "imperial";
}

export default function WeatherCard({
  weather,
  unit = "metric",
}: WeatherCardProps) {
  const condition = weather.weather[0].main;
  const { icon, gradient } = getWeatherIcon(condition);
  const greeting = getGreeting();

  return (
    <div
      className="animate-fade-in overflow-hidden rounded-3xl bg-[var(--color-bg-card)] 
                    border border-[var(--color-border)] shadow-xl"
    >
      {/* Header with gradient */}
      <div className={`relative bg-gradient-to-br ${gradient} px-10 py-15`}>
        {/* Decorative circles */}
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -right-5 top-20 h-24 w-24 rounded-full bg-white/10" />

        <div className="relative z-10">
          <p className="text-white/80 text-sm font-medium mb-1">{greeting}</p>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {weather.name}
              </h2>
              <p className="text-white/90 text-lg capitalize">
                {weather.weather[0].description}
              </p>
            </div>
            <span className="text-6xl animate-float">{icon}</span>
          </div>

          <div className="mt-6">
            <span className="text-7xl font-light text-white tracking-tight">
              {Math.round(weather.main.temp)}°
            </span>
            <span className="text-2xl text-white/70 ml-1">
              {unit === "metric" ? "C" : "F"}
            </span>
          </div>
        </div>
      </div>

      {/* Stats section */}
      <div className="grid grid-cols-2 divide-x divide-[var(--color-border)]">
        <div className="px-8 py-6 group hover:bg-[var(--color-bg-tertiary)] transition-colors">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl 
                          bg-blue-500/10 text-blue-500"
            >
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

        <div className="px-8 py-6 group hover:bg-[var(--color-bg-tertiary)] transition-colors">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl 
                          bg-emerald-500/10 text-emerald-500"
            >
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
    </div>
  );
}

"use client";

import type { ForecastItem } from "@/src/types/weather";
import { getWeatherIcon, formatDate } from "@/src/utils/weatherHelpers";

interface ForecastCardProps {
  forecast: ForecastItem;
  unit?: "metric" | "imperial";
  index?: number;
}

export default function ForecastCard({
  forecast,
  unit = "metric",
  index = 0,
}: ForecastCardProps) {
  const { icon } = getWeatherIcon(forecast.condition);
  const { day, date } = formatDate(forecast.date);

  return (
    <div
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] 
                 p-4 text-center transition-colors hover:bg-[var(--color-bg-card-hover)]"
    >
      {/* Day and date */}
      <p className="text-[var(--color-text-primary)] font-semibold">{day}</p>
      <p className="text-[var(--color-text-tertiary)] text-xs">{date}</p>

      {/* Weather icon */}
      <div className="my-3">
        <span className="text-3xl">{icon}</span>
      </div>

      {/* Temperature */}
      <p className="text-xl font-bold text-[var(--color-text-primary)]">
        {Math.round(forecast.temp)}°
        <span className="text-sm font-normal text-[var(--color-text-tertiary)]">
          {unit === "metric" ? "C" : "F"}
        </span>
      </p>

      {/* Condition */}
      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
        {forecast.condition}
      </p>
    </div>
  );
}

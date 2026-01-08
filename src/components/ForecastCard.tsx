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
                 p-5 flex flex-col items-center transition-all duration-200 
                 hover:border-[var(--color-accent)]"
    >
      {/* Day and date */}
      <div className="text-center mb-4">
        <p className="text-[var(--color-text-primary)] text-base font-semibold">
          {day}
        </p>
        <p className="text-[var(--color-text-tertiary)] text-sm mt-1">{date}</p>
      </div>

      {/* Weather icon */}
      <span className="text-3xl my-3">{icon}</span>

      {/* Temperature */}
      <p className="text-2xl mx-3 font-bold text-[var(--color-text-primary)] mt-3">
        {Math.round(forecast.temp)}°
        <span className="text-sm font-normal text-[var(--color-text-tertiary)]">
          {unit === "metric" ? "C" : "F"}
        </span>
      </p>

      {/* Condition */}
      <p className="text-sm text-[var(--color-text-tertiary)] mt-2">
        {forecast.condition}
      </p>
    </div>
  );
}

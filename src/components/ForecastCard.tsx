"use client";

import type { ForecastItem } from "@/src/types/weather";

interface ForecastCardProps {
  forecast: ForecastItem;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-4 text-center text-white">
      <p className="text-sm text-gray-400">{forecast.date}</p>
      <p className="mt-2 text-lg font-semibold">{Math.round(forecast.temp)}°</p>
      <p className="mt-1 text-sm text-gray-300">{forecast.condition}</p>
    </div>
  );
}


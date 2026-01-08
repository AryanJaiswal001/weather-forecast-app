"use client";

import type { CurrentWeatherResponse } from "@/src/types/weather";
import { getWeatherIcon, getGreeting } from "@/src/utils/weatherHelpers";

interface WeatherHeroProps {
  weather: CurrentWeatherResponse;
  unit?: "metric" | "imperial";
}

export default function WeatherHero({
  weather,
  unit = "metric",
}: WeatherHeroProps) {
  const condition = weather.weather[0].main;
  const { icon, gradient } = getWeatherIcon(condition);
  const greeting = getGreeting();

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-10 shadow-xl`}
    >
      {/* Decorative elements */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-sm" />

      {/* Large decorative icon on right */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20">
        <span className="text-[120px]">{icon}</span>
      </div>

      <div className="relative z-10">
        {/* Greeting badge */}
        <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          {greeting}
        </span>

        {/* City and condition */}
        <div className="mb-4">
          <h2 className="text-3xl font-bold text-white">{weather.name}</h2>
          <p className="text-white/80 text-base capitalize mt-2">
            {weather.weather[0].description}
          </p>
        </div>

        {/* Temperature display */}
        <div className="flex items-baseline gap-1 mt-6">
          <span className="text-7xl font-bold text-white leading-none">
            {Math.round(weather.main.temp)}
          </span>
          <span className="text-3xl font-light text-white/80">°</span>
          <span className="text-xl font-medium text-white/70">
            {unit === "metric" ? "C" : "F"}
          </span>
        </div>
      </div>
    </div>
  );
}

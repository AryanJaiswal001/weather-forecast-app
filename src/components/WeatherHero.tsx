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
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} 
                  p-8 md:p-10 lg:p-12 shadow-xl`}
    >
      {/* Decorative circles */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -right-5 top-20 h-24 w-24 rounded-full bg-white/10" />

      <div className="relative z-10">
        <p className="text-white/80 text-sm font-medium mb-3">{greeting}</p>

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {weather.name}
            </h2>
            <p className="text-white/90 text-lg capitalize">
              {weather.weather[0].description}
            </p>
          </div>
          <span className="text-6xl md:text-7xl animate-float">{icon}</span>
        </div>

        <div className="mt-8 md:mt-10">
          <span className="text-7xl md:text-8xl font-light text-white tracking-tight">
            {Math.round(weather.main.temp)}°
          </span>
          <span className="text-2xl md:text-3xl text-white/70 ml-1">
            {unit === "metric" ? "C" : "F"}
          </span>
        </div>
      </div>
    </div>
  );
}

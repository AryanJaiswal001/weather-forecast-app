"use client";

import type { CurrentWeatherResponse } from "@/src/types/weather"

interface WeatherCardProps {
  weather: CurrentWeatherResponse;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <div className="mt-6 rounded-xl border border-gray-700 bg-gray-900 p-6 text-white shadow-lg">
      <h2 className="text-2xl font-semibold">{weather.name}</h2>

      <p className="mt-2 text-4xl font-bold">
        {Math.round(weather.main.temp)}°
      </p>

      <p className="mt-1 text-lg capitalize text-gray-300">
        {weather.weather[0].description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-300">
        <div>
          <span className="block text-gray-400">Humidity</span>
          <span>{weather.main.humidity}%</span>
        </div>

        <div>
          <span className="block text-gray-400">Wind</span>
          <span>{weather.wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );

}

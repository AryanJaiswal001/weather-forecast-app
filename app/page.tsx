"use client";

import SearchBar from "@/src/components/SearchBar";
import WeatherCard from "@/src/components/WeatherCard";
import { useWeather } from "@/src/hooks/useWeather";
import Skeleton from "@/src/components/Skeleton";
import { useGeolocation } from "@/src/hooks/useGeolocation";
import ForecastCard from "@/src/components/ForecastCard";
import { useEffect, useRef } from "react";

export default function Home() {
  const {
    weather,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    fetchForecastByCity,
    unit,
    toggleUnit,
    forecast,
  } = useWeather();
  const { coords } = useGeolocation();
  const hasInitialFetch = useRef(false);

  useEffect(() => {
    if (coords && !hasInitialFetch.current) {
      hasInitialFetch.current = true;
      fetchByCoords(coords.latitude, coords.longtitude);
    }
  }, [coords, fetchByCoords]);

  const handleSearch = (city: string) => {
    fetchByCity(city);
    fetchForecastByCity(city);
  };

  console.log("Render:", { weather, loading, error });

  return (
    <main className="min-h-screen p-4">
      <SearchBar onSearch={handleSearch} />

      {/* Unit Toggle */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-gray-400">Unit:</span>

        <button
          onClick={toggleUnit}
          className="rounded-md border border-gray-600 px-3 py-1 text-sm text-white hover:bg-gray-800 transition"
        >
          {unit === "metric" ? "°C" : "°F"}
        </button>
      </div>

      {/* Weather Display */}
      <div className="mt-6 text-green-400">
        {loading && <Skeleton></Skeleton>}
        {error && <p className="text-red-500">{error}</p>}
        {weather && <WeatherCard weather={weather}></WeatherCard>}

        {/* Forecast Display */}
        {forecast && forecast.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-4 text-lg font-semibold text-white">
              5-Day Forecast
            </h3>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {forecast.map((day) => (
                <ForecastCard key={day.date} forecast={day} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

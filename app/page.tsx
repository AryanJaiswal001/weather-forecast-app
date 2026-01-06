"use client";

import SearchBar from "@/src/components/SearchBar";
import WeatherCard from "@/src/components/WeatherCard";
import { useWeather } from "@/src/hooks/useWeather";
import Skeleton from "@/src/components/Skeleton";
import { useGeolocation } from "@/src/hooks/useGeolocation";
import { useEffect } from "react";



export default function Home() {
  const { weather, loading, error, fetchByCity,fetchByCoords, unit,toggleUnit } = useWeather();
  const { coords } = useGeolocation();

  useEffect(() => {
    if (coords) {
      fetchByCoords(coords.latitude, coords.longtitude);
    }
  }, [coords,fetchByCoords]);

  
  console.log("Render:", { weather, loading, error });

  return (
    <main className="min-h-screen p-4">
      <SearchBar onSearch={fetchByCity} />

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

      <div className="mt-6 text-green-400">
        {loading && <Skeleton></Skeleton>}
        {error && <p className="text-red-500">{error}</p>}
        {weather && <WeatherCard weather={weather}></WeatherCard>}
      </div>
    </main>
  );
}

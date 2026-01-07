"use client";

import { useWeather } from "@/src/hooks/useWeather";
import { useGeolocation } from "@/src/hooks/useGeolocation";
import Header from "@/src/components/Header";
import WeatherHero from "@/src/components/WeatherHero";
import WeatherDetails from "@/src/components/WeatherDetails";
import ForecastCard from "@/src/components/ForecastCard";
import Skeleton, { ForecastSkeleton } from "@/src/components/Skeleton";
import SearchControls from "@/src/components/SearchControls";
import EmptyState from "@/src/components/EmptyState";
import { useEffect, useRef } from "react";

export default function Home() {
  const {
    weather,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    fetchForecastByCity,
    fetchForecastByCoords,
    unit,
    toggleUnit,
    forecast,
  } = useWeather();
  const {
    coords,
    loading: locationLoading,
    error: locationError,
    requestLocation,
  } = useGeolocation();

  const hasInitialFetch = useRef(false);

  useEffect(() => {
    if (coords && !hasInitialFetch.current) {
      hasInitialFetch.current = true;
      fetchByCoords(coords.latitude, coords.longitude);
      fetchForecastByCoords(coords.latitude, coords.longitude);
    }
  }, [coords, fetchByCoords, fetchForecastByCoords]);

  const handleSearch = (city: string) => {
    fetchByCity(city);
    fetchForecastByCity(city);
  };

  const handleLocationClick = () => {
    hasInitialFetch.current = false;
    requestLocation();
  };

  const showEmptyState = !loading && !weather && !error;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Section 1: Header (Global Controls Only) */}
      <Header />

      {/* Centered Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6">
        {/* Section 2: Search & Location Controls */}
        <section className="mt-8">
          <SearchControls
            onSearch={handleSearch}
            onLocationClick={handleLocationClick}
            locationLoading={locationLoading}
            locationError={locationError}
            unit={unit}
            onUnitToggle={toggleUnit}
          />
        </section>

        {/* Error State */}
        {error && (
          <div
            className="mt-10 flex items-center gap-3 rounded-2xl border border-red-500/20 
                       bg-red-500/10 px-6 py-4"
          >
            <svg
              className="h-5 w-5 text-red-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-red-500 font-medium">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {showEmptyState && (
          <section className="mt-10">
            <EmptyState />
          </section>
        )}

        {/* Loading State */}
        {loading && (
          <div className="mt-10 space-y-8">
            <Skeleton />
            <div className="mt-12">
              <div className="mb-6 h-6 w-32 rounded-lg animate-shimmer" />
              <ForecastSkeleton />
            </div>
          </div>
        )}

        {/* Weather Content */}
        {!loading && weather && (
          <>
            {/* Section 3: Primary Weather Hero */}
            <section className="mt-10">
              <WeatherHero weather={weather} unit={unit} />
            </section>

            {/* Section 4a: Weather Details */}
            <section className="mt-8">
              <WeatherDetails weather={weather} unit={unit} />
            </section>

            {/* Section 4b: 5-Day Forecast */}
            {forecast && forecast.length > 0 && (
              <section className="mt-12">
                <div className="mb-6 flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[var(--color-accent)] to-purple-500" />
                  <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    5-Day Forecast
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                  {forecast.map((day, index) => (
                    <ForecastCard
                      key={day.date}
                      forecast={day}
                      unit={unit}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[var(--color-border)] py-8">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm text-[var(--color-text-tertiary)]">
            Weather data provided by OpenWeatherMap
          </p>
        </div>
      </footer>
    </div>
  );
}

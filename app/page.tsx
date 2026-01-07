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
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
      {/* Header - Full width, manages its own internal spacing */}
      <Header />

      {/* Main Content - Single width container for all page content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6">
        {/* Search Controls Section */}
        <section className="pt-10">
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
          <section className="mt-8">
            <div
              className="flex items-center gap-3 rounded-2xl border border-red-500/20 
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
          </section>
        )}

        {/* Empty State */}
        {showEmptyState && (
          <section className="mt-8">
            <EmptyState />
          </section>
        )}

        {/* Loading State */}
        {loading && (
          <section className="mt-8 space-y-8">
            <Skeleton />
            <div className="pt-4">
              <div className="mb-6 h-6 w-32 rounded-lg animate-shimmer" />
              <ForecastSkeleton />
            </div>
          </section>
        )}

        {/* Weather Content */}
        {!loading && weather && (
          <div className="mt-8 space-y-8">
            {/* Weather Hero */}
            <section>
              <WeatherHero weather={weather} unit={unit} />
            </section>

            {/* Weather Details */}
            <section>
              <WeatherDetails weather={weather} unit={unit} />
            </section>

            {/* 5-Day Forecast */}
            {forecast && forecast.length > 0 && (
              <section className="pt-4">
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
          </div>
        )}
      </main>

      {/* Footer - Full width, manages its own internal spacing */}
      <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-center text-sm text-[var(--color-text-tertiary)]">
            Weather data provided by OpenWeatherMap
          </p>
        </div>
      </footer>
    </div>
  );
}

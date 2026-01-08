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
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* Search Controls - Sticky */}
        <div className="sticky top-0 z-20 bg-[var(--color-bg-primary)] pt-6 pb-4">
          <div className="max-w-7xl mx-auto px-6">
            <SearchControls
              onSearch={handleSearch}
              onLocationClick={handleLocationClick}
              locationLoading={locationLoading}
              locationError={locationError}
              unit={unit}
              onUnitToggle={toggleUnit}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-6">
          {/* Error State */}
          {error && (
            <div className="mb-6">
              <div
                className="flex items-center gap-3 rounded-xl border border-red-500/20 
                           bg-red-500/10 px-5 py-4"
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
            </div>
          )}

          {/* Empty State */}
          {showEmptyState && <EmptyState />}

          {/* Loading State */}
          {loading && (
            <div className="space-y-6">
              <Skeleton />
              <div>
                <div className="mb-6 h-5 w-32 rounded-lg animate-shimmer" />
                <ForecastSkeleton />
              </div>
            </div>
          )}

          {/* Weather Content */}
          {!loading && weather && (
            <div>
              {/* Hero Card - Full Width */}
              <div className="mb-6">
                <WeatherHero weather={weather} unit={unit} />
              </div>

              {/* Stats Cards - Below Hero */}
              <div className="mb-8">
                <WeatherDetails weather={weather} unit={unit} />
              </div>

              {/* 5-Day Forecast */}
              {forecast && forecast.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                    5-Day Forecast
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
                    {forecast.map((day, index) => (
                      <ForecastCard
                        key={day.date}
                        forecast={day}
                        unit={unit}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-center text-sm text-[var(--color-text-tertiary)]">
            Weather data provided by OpenWeatherMap
          </p>
        </div>
      </footer>
    </div>
  );
}

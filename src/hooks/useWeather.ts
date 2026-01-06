import { useState } from "react";
import { CurrentWeatherResponse } from "@/src/types/weather";

export function useWeather() {
  const [weather, setWeather] = useState<CurrentWeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const toggleUnit = () => {
    setUnit((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  const fetchByCity = async (city: string) => {
    console.log("fetchByCity called with:", city);

    if (!city) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
      );

      console.log("Response status:", res.status);

      if (!res.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data: CurrentWeatherResponse = await res.json();
      console.log("Weather data:", data);

      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fetchByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch weather");
      }

      const data: CurrentWeatherResponse = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };


  return {
    weather,
    loading,
    error,
    unit,
    toggleUnit,
    fetchByCity,
    fetchByCoords,
  };
}

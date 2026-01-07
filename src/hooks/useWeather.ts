import { useState, useCallback } from "react";
import { CurrentWeatherResponse } from "@/src/types/weather";
import type { ForecastItem, ForecastResponseItem } from "@/src/types/weather";

export function useWeather() {
  const [weather, setWeather] = useState<CurrentWeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [forecast, setForecast] = useState<ForecastItem[] | null>(null);

  const toggleUnit = () => {
    setUnit((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  const fetchByCity = useCallback(
    async (city: string) => {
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
    },
    [unit]
  );

  const fetchForecastByCity = useCallback(
    async (city: string) => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch forecast");
        }

        const data = await res.json();

        const dailyMap = new Map<string, ForecastItem>();

        (data.list as ForecastResponseItem[]).forEach((item) => {
          const date = item.dt_txt.split(" ")[0];

          if (!dailyMap.has(date)) {
            dailyMap.set(date, {
              date,
              temp: item.main.temp,
              condition: item.weather[0].main,
            });
          }
        });

        setForecast(Array.from(dailyMap.values()).slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    },
    [unit]
  );

  const fetchByCoords = useCallback(
    async (lat: number, lon: number) => {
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
    },
    [unit]
  );

  const fetchForecastByCoords = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch forecast");
      }

      const data = await res.json();

      const dailyMap = new Map<string, ForecastItem>();

      data.list.forEach((item: ForecastResponseItem) => {
        const date = item.dt_txt.split(" ")[0];

        if (!dailyMap.has(date)) {
          dailyMap.set(date, {
            date,
            temp: item.main.temp,
            condition: item.weather[0].main,
          });
        }
      });

      setForecast(Array.from(dailyMap.values()).slice(0, 5));
    } catch (err) {
      console.error(err);
    }
  };


  return {
    weather,
    forecast,
    loading,
    error,
    unit,
    toggleUnit,
    fetchByCity,
    fetchByCoords,
    fetchForecastByCity,
    fetchForecastByCoords,
  };
}

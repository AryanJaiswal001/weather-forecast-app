// Weather-related TypeScript types and interfaces
// This file will contain type definitions for:
// - Weather API responses
// - Current weather data
// - Forecast data
// - Location/coordinates
// - Temperature units
export interface WeatherCondition {
  main: string;
  description: string;
}

export interface WeatherMain {
  temp: number;
  humidity: number;
}

export interface Wind {
  speed: number;
}

export interface CurrentWeatherResponse {
  name: string;
  weather: WeatherCondition[];
  main: WeatherMain;
  wind: Wind;
}

export interface ForecastItem {
    date: string;
    temp: number;
    condition:string;
}

export interface ForecastResponseItem {
    dt_txt: string;
    main:{
        temp:number;
    };
    weather:{
        main:string;
    }[];
}
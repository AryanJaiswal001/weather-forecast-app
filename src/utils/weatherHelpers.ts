// Weather condition to icon mapping with colors
export const weatherIcons: Record<string, { icon: string; gradient: string }> =
  {
    Clear: {
      icon: "☀️",
      gradient: "from-amber-400 to-orange-500",
    },
    Clouds: {
      icon: "☁️",
      gradient: "from-slate-400 to-slate-600",
    },
    Rain: {
      icon: "🌧️",
      gradient: "from-blue-400 to-blue-600",
    },
    Drizzle: {
      icon: "🌦️",
      gradient: "from-blue-300 to-blue-500",
    },
    Thunderstorm: {
      icon: "⛈️",
      gradient: "from-purple-500 to-indigo-700",
    },
    Snow: {
      icon: "❄️",
      gradient: "from-cyan-200 to-blue-300",
    },
    Mist: {
      icon: "🌫️",
      gradient: "from-gray-300 to-gray-500",
    },
    Smoke: {
      icon: "🌫️",
      gradient: "from-gray-400 to-gray-600",
    },
    Haze: {
      icon: "🌫️",
      gradient: "from-amber-200 to-amber-400",
    },
    Dust: {
      icon: "💨",
      gradient: "from-amber-300 to-amber-500",
    },
    Fog: {
      icon: "🌁",
      gradient: "from-gray-300 to-gray-500",
    },
    Sand: {
      icon: "💨",
      gradient: "from-amber-400 to-orange-400",
    },
    Ash: {
      icon: "🌋",
      gradient: "from-gray-500 to-gray-700",
    },
    Squall: {
      icon: "💨",
      gradient: "from-slate-500 to-slate-700",
    },
    Tornado: {
      icon: "🌪️",
      gradient: "from-gray-600 to-gray-800",
    },
  };

export function getWeatherIcon(condition: string): {
  icon: string;
  gradient: string;
} {
  return (
    weatherIcons[condition] || {
      icon: "🌡️",
      gradient: "from-blue-400 to-blue-600",
    }
  );
}

export function formatTemperature(
  temp: number,
  unit: "metric" | "imperial" = "metric"
): string {
  return `${Math.round(temp)}°${unit === "metric" ? "C" : "F"}`;
}

export function formatDate(dateString: string): { day: string; date: string } {
  const date = new Date(dateString);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return {
    day: days[date.getDay()],
    date: `${months[date.getMonth()]} ${date.getDate()}`,
  };
}

export function getTimeOfDay(): "morning" | "afternoon" | "evening" | "night" {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
}

export function getGreeting(): string {
  const timeOfDay = getTimeOfDay();
  const greetings = {
    morning: "Good morning",
    afternoon: "Good afternoon",
    evening: "Good evening",
    night: "Good night",
  };
  return greetings[timeOfDay];
}

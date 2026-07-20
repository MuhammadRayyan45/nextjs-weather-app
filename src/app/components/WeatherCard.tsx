import {
  Droplets,
  Wind,
  Gauge,
  Thermometer,
  ArrowDown,
  ArrowUp,
  Eye,
  Sunrise,
  Sunset,
} from "lucide-react";
import { WeatherData } from "@/types/weather";

type WeatherCardProps = {
  weather: WeatherData;
};

const WeatherCard = ({ weather }: WeatherCardProps) => {
  if (!weather) return null;

  const sunrise = new Date(
    weather.sys.sunrise * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const sunset = new Date(
    weather.sys.sunset * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

      {/* Top */}
      <div className="text-center">
        <p className="text-lg text-gray-300">
          {weather.sys.country}
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          {weather.name}
        </h2>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
          className="mx-auto h-32 w-32"
        />

        <h1 className="text-6xl font-bold text-white">
          {Math.round(weather.main.temp)}°
        </h1>

        <p className="mt-2 text-xl capitalize text-gray-300">
          {weather.weather[0].description}
        </p>
      </div>

      {/* Details */}
      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

        {/* Humidity */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Droplets className="mx-auto mb-3 text-sky-400" />
          <p className="text-sm text-gray-400">Humidity</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {weather.main.humidity}%
          </h3>
        </div>

        {/* Wind */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Wind className="mx-auto mb-3 text-sky-400" />
          <p className="text-sm text-gray-400">Wind</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {weather.wind.speed} m/s
          </h3>
        </div>

        {/* Pressure */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Gauge className="mx-auto mb-3 text-sky-400" />
          <p className="text-sm text-gray-400">Pressure</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {weather.main.pressure} hPa
          </h3>
        </div>

        {/* Feels Like */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Thermometer className="mx-auto mb-3 text-sky-400" />
          <p className="text-sm text-gray-400">Feels Like</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {Math.round(weather.main.feels_like)}°
          </h3>
        </div>

        {/* Min Temp */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <ArrowDown className="mx-auto mb-3 text-blue-400" />
          <p className="text-sm text-gray-400">Min Temp</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {Math.round(weather.main.temp_min)}°
          </h3>
        </div>

        {/* Max Temp */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <ArrowUp className="mx-auto mb-3 text-red-400" />
          <p className="text-sm text-gray-400">Max Temp</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {Math.round(weather.main.temp_max)}°
          </h3>
        </div>

        {/* Visibility */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Eye className="mx-auto mb-3 text-cyan-400" />
          <p className="text-sm text-gray-400">Visibility</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {(weather.visibility / 1000).toFixed(1)} km
          </h3>
        </div>

        {/* Sunrise */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Sunrise className="mx-auto mb-3 text-yellow-400" />
          <p className="text-sm text-gray-400">Sunrise</p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            {sunrise}
          </h3>
        </div>

        {/* Sunset */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <Sunset className="mx-auto mb-3 text-orange-400" />
          <p className="text-sm text-gray-400">Sunset</p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            {sunset}
          </h3>
        </div>

      </div>
    </div>
  );
};

export default WeatherCard;
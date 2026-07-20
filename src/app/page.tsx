"use client";

import { useEffect, useState } from "react";

import Navbar from "@/app/components/Navbar";
import SearchBar from "@/app/components/SearchBar";
import WeatherCard from "@/app/components/WeatherCard";
import Forecast from "@/app/components/Forecast";
import HourlyForecast from "@/app/components/HourlyForecast";
import { getWeather, getForecast } from "@/lib/weather";
import { WeatherData, ForecastData } from "@/types/weather";

export default function Home() {
  const [city, setCity] = useState("Karachi");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 📍 Current Location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
          );

          if (!response.ok) {
            throw new Error("Failed to fetch current location weather");
          }

          const data = await response.json();

          setCity(data.name);
        } catch (err) {
          console.error(err);
          alert("Unable to fetch your current location weather.");
        }
      },
      () => {
        alert("Please allow location access.");
      }
    );
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const weatherData = await getWeather(city);
        const forecastData = await getForecast(city);

        setWeather(weatherData);
        setForecast(forecastData);
      } catch (err) {
        console.error(err);

        setWeather(null);
        setForecast(null);

        setError("City not found!");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Navbar />

      <section className="px-6 py-10">
        <SearchBar
          onSearch={setCity}
          onCurrentLocation={getCurrentLocation}
        />

        <h2 className="mt-8 text-center text-lg text-white">
          Selected City:
          <span className="ml-2 font-bold text-sky-400">
            {city}
          </span>
        </h2>

        {loading && (
          <div className="mt-10 text-center">
            <p className="text-xl font-semibold text-white">
              Loading Weather...
            </p>
          </div>
        )}

        {error && (
          <div className="mt-10 text-center">
            <p className="text-xl font-semibold text-red-500">
              {error}
            </p>
          </div>
        )}

        {!loading && weather && (
          <>
            <WeatherCard weather={weather} />

            {forecast && (
              <HourlyForecast forecast={forecast} />
            )}

            {forecast && (
              <Forecast forecast={forecast} />
            )}
          </>
        )}
      </section>
    </main>
  );
}
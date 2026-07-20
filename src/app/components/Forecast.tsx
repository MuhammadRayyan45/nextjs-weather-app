import { ForecastData, ForecastItem } from "@/types/weather";

type ForecastProps = {
  forecast: ForecastData;
};

const Forecast = ({ forecast }: ForecastProps) => {
  const dailyForecast = forecast.list.filter((item: ForecastItem) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="mx-auto mt-10 max-w-5xl">
      <h2 className="mb-6 text-center text-3xl font-bold text-white">
        5 Day Forecast
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {dailyForecast.map((item: ForecastItem) => (
          <div
            key={item.dt}
            className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur-xl"
          >
            <p className="text-gray-300">
              {new Date(item.dt_txt).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="mx-auto"
            />

            <h3 className="text-2xl font-bold text-white">
              {Math.round(item.main.temp)}°
            </h3>

            <p className="text-sm capitalize text-gray-300">
              {item.weather[0].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
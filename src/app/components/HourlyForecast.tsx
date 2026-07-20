import { ForecastData } from "@/types/weather";
type HourlyForecastProps = {
  forecast: ForecastData;
};

const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  if (!forecast) return null;

  const hourlyData = forecast.list.slice(0, 8);

  return (
    <div className="mx-auto mt-10 max-w-6xl">
      <h2 className="mb-6 text-center text-3xl font-bold text-white">
        Hourly Forecast
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {hourlyData.map((item: any) => (
          <div
            key={item.dt}
            className="min-w-140px rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-xl"
          >
            <p className="text-gray-300">
              {new Date(item.dt_txt).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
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
              {item.weather[0].main}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
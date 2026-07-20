export interface WeatherData {
  name: string;

  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };

  wind: {
    speed: number;
  };

  visibility: number;

  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
}

export interface ForecastItem {
  dt: number;
  dt_txt: string;

  main: {
    temp: number;
  };

  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
}

export interface ForecastData {
  list: ForecastItem[];
}
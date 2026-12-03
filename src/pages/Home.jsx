
import { useEffect, useState } from "react";
import {
  getWeather,
  getWeatherCondition,
  getWeatherIcon,
} from "../services/weatherAPI";

export default function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(
    () => localStorage.getItem("temperatureUnit") || "C"
  );

  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  useEffect(() => {
    let active = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city);

        if (active) {
          setWeather(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      active = false;
    };
  }, [city]);

  const temperature = weather
    ? unit === "C"
      ? weather.temperature_2m
      : (weather.temperature_2m * 9) / 5 + 32
    : null;

  const feelsLike = weather
    ? unit === "C"
      ? weather.apparent_temperature
      : (weather.apparent_temperature * 9) / 5 + 32
    : null;

  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">YOUR PERSONAL WEATHER FORECAST</p>
        <h1>Weather Around the World</h1>
        <p>Stay updated with real-time weather conditions.</p>

        <div className="weather-controls">
          <div>
            <label htmlFor="city">Choose a city</label>
            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="Kathmandu">Kathmandu</option>
              <option value="London">London</option>
              <option value="Tokyo">Tokyo</option>
              <option value="NewYork">New York</option>
              <option value="Sydney">Sydney</option>
              <option value="Dubai">Dubai</option>
            </select>
          </div>

          <div>
            <label htmlFor="unit">Temperature unit</label>
            <select
              id="unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
            </select>
          </div>
        </div>
      </section>

      <section className="weather-section">
        {loading && <p className="status">Loading weather information...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && weather && (
          <>
            <div className="weather-card main-weather">
              <div>
                <p className="city-name">Current Weather in</p>
                <h2>{city === "NewYork" ? "New York" : city}</h2>
                <p className="condition">
                  {getWeatherCondition(weather.weather_code)}
                </p>
              </div>

              <div className="weather-icon">
                {getWeatherIcon(weather.weather_code, weather.is_day)}
              </div>

              <div className="temperature">
                {Math.round(temperature)}°{unit}
              </div>

              <p className="feels-like">
                Feels like {Math.round(feelsLike)}°{unit}
              </p>
            </div>

            <div className="weather-details">
              <div className="weather-card detail-card">
                <span>💧</span>
                <h3>Humidity</h3>
                <p>{weather.relative_humidity_2m}%</p>
              </div>

              <div className="weather-card detail-card">
                <span>🌧️</span>
                <h3>Precipitation</h3>
                <p>{weather.precipitation} mm</p>
              </div>

              <div className="weather-card detail-card">
                <span>🌡️</span>
                <h3>Temperature</h3>
                <p>{Math.round(temperature)}°{unit}</p>
              </div>
            </div>

            <p className="updated">
              Weather data from Open-Meteo · Updated: {weather.time}
            </p>
          </>
        )}
      </section>
    </main>
  );
}

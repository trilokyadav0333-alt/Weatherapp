import axios from "axios";
import { useEffect, useState } from "react";

const cities = ["Kathmandu", "Rajbiraj", "Ithari", "Birgunj", "Dhangadi"];

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Kathmandu');
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  useEffect(() => {
    let isCurrentRequest = true;

    async function loadWeather() {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=72999b2083fc542a2caaeec5284c0ee9&units=${unit}`
        );
        if (isCurrentRequest) {
          setWeather(response.data);
        }
      } catch (error) {
        if (isCurrentRequest) {
          console.error("Failed to fetch weather:", error);
          setError('Weather data could not be loaded. Please try again later.');
        }
      } finally {
        if (isCurrentRequest) {
          setLoading(false);
        }
      }
    }

    loadWeather();
    return () => {
      isCurrentRequest = false;
    };
  }, [city, unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    setLoading(true);
    setError('');
    localStorage.setItem("unit", newUnit);
  }

  const handleCityChange = (event) => {
    setCity(event.target.value);
    setLoading(true);
    setError('');
  }

  return (
    <main className="page-content">
      <div className="page-heading">
        <p className="eyebrow">Your local forecast</p>
        <h1>Weather at a glance</h1>
        <p>Current conditions and details for your city.</p>
      </div>

      <section className="weather-card" aria-label="Current weather">
        <div className="weather-controls">
          <div className="city-field">
            <label htmlFor="city-select">Choose a city</label>
            <select
              id="city-select"
              value={city}
              onChange={handleCityChange}
            >
              {cities.map((cityOption) => (
                <option key={cityOption} value={cityOption}>
                  {cityOption}
                </option>
              ))}
            </select>
          </div>
          <button className="unit-toggle" type="button" onClick={handleUnitChange}>
            Switch to °{unit === "metric" ? "F" : "C"}
          </button>
        </div>

        {error ? (
          <p className="weather-message error" role="alert">{error}</p>
        ) : loading ? (
          <p className="weather-message" role="status">Loading current weather...</p>
        ) : weather && (
          <>
            <div className="weather-main" aria-live="polite">
              <div className="weather-location">
                {weather.weather?.[0]?.icon && (
                  <img
                    className="weather-icon"
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={weather.weather[0].description || "Weather"}
                  />
                )}
                <div>
                  <h2>{weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ''}</h2>
                  <p>{weather.weather?.[0]?.description || "Current conditions"}</p>
                </div>
              </div>
              <div className="temperature">
                {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-card">
                <span>Feels like</span>
                <strong>{Math.round(weather.main.feels_like)}°{unit === "metric" ? "C" : "F"}</strong>
              </div>
              <div className="detail-card">
                <span>Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>
              <div className="detail-card">
                <span>Wind speed</span>
                <strong>{weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}</strong>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Home;
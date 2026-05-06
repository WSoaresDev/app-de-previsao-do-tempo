/**
 * weather.js — Nimbus Weather App
 * OpenWeatherMap API service layer (ES6+)
 */

const WeatherService = (() => {
  const BASE_URL = 'https://api.openweathermap.org/data/2.5';
  const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
  const UNITS = 'metric';
  const LANG = 'pt_br';

  async function _fetch(url) {
    const response = await fetch(url);
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${response.status}`);
    }
    return response.json();
  }

  /**
   * Get current weather by city name
   */
  async function getByCity(city) {
    const key = Config.getKey();
    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${UNITS}&lang=${LANG}&appid=${key}`;
    return _fetch(url);
  }

  /**
   * Get current weather by coords
   */
  async function getByCoords(lat, lon) {
    const key = Config.getKey();
    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${UNITS}&lang=${LANG}&appid=${key}`;
    return _fetch(url);
  }

  /**
   * Get 5-day forecast (3h intervals → we aggregate to daily)
   */
  async function getForecastByCoords(lat, lon) {
    const key = Config.getKey();
    const url = `${FORECAST_URL}?lat=${lat}&lon=${lon}&units=${UNITS}&lang=${LANG}&appid=${key}`;
    return _fetch(url);
  }

  async function getForecastByCity(city) {
    const key = Config.getKey();
    const url = `${FORECAST_URL}?q=${encodeURIComponent(city)}&units=${UNITS}&lang=${LANG}&appid=${key}`;
    return _fetch(url);
  }

  /**
   * Aggregate 3h forecast list into daily summaries
   * Returns array of { date, dayName, icon, tempMax, tempMin }
   */
  function aggregateForecast(forecastData) {
    const days = {};
    const today = new Date().toDateString();

    forecastData.list.forEach(item => {
      const d = new Date(item.dt * 1000);
      const key = d.toDateString();
      if (key === today) return; // skip today

      if (!days[key]) {
        days[key] = {
          date: d,
          dayName: d.toLocaleDateString('pt-BR', { weekday: 'short' }),
          icon: item.weather[0].icon,
          desc: item.weather[0].description,
          temps: [],
        };
      }
      days[key].temps.push(item.main.temp);
      // prefer noon icon
      if (d.getHours() >= 11 && d.getHours() <= 14) {
        days[key].icon = item.weather[0].icon;
      }
    });

    return Object.values(days)
      .slice(0, 5)
      .map(d => ({
        ...d,
        tempMax: Math.round(Math.max(...d.temps)),
        tempMin: Math.round(Math.min(...d.temps)),
      }));
  }

  /**
   * Build the official OpenWeatherMap icon URL
   */
  function iconUrl(code, size = '@2x') {
    return `https://openweathermap.org/img/wn/${code}${size}.png`;
  }

  return { getByCity, getByCoords, getForecastByCoords, getForecastByCity, aggregateForecast, iconUrl };
})();

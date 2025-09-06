import { useState } from 'react';
import SearchForm from './components/SearchForm';
import WeatherCard from './components/WeatherCard';
import { getWeatherByCity } from './services/weatherService';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (cityName) => {
    setLoading(true);
    setError(null);

    try {
      const weatherData = await getWeatherByCity(cityName);
      setWeather(weatherData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Animated rain/snow effects */}
      {weather && weather.weather[0].description.includes('rain') && (
        <div className="rain-animation">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className="rain-drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.5 + Math.random() * 0.5}s`
              }}
            />
          ))}
        </div>
      )}

      {weather && weather.weather[0].description.includes('snow') && (
        <div className="snow-animation">
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className="snow-flake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">WeatherNow</h1>
          <p className="app-subtitle">Real-time weather information</p>
        </header>

        <main className="app-main">
          <SearchForm onSearch={handleSearch} loading={loading} />
          <WeatherCard weather={weather} loading={loading} error={error} />
        </main>

        <footer className="app-footer">
          <p>development by Mohamed Wael in codveda </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
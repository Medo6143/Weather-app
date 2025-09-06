import { Cloud, Sun, CloudRain, CloudSnow, Wind, Thermometer, Droplets, Eye } from 'lucide-react';
import { useEffect, useState } from 'react';

const WeatherCard = ({ weather, loading, error }) => {
  const [rainDrops, setRainDrops] = useState([]);
  const [snowFlakes, setSnowFlakes] = useState([]);

  useEffect(() => {
    if (weather) {
      const condition = weather.weather[0].main.toLowerCase();
      
      if (condition.includes('rain') || condition.includes('drizzle')) {
        const drops = Array.from({ length: 30 }, (_, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 2,
          duration: 0.8 + Math.random() * 0.4
        }));
        setRainDrops(drops);
        setSnowFlakes([]);
      } else if (condition.includes('snow')) {
        const flakes = Array.from({ length: 20 }, (_, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 3,
          duration: 3 + Math.random() * 2
        }));
        setSnowFlakes(flakes);
        setRainDrops([]);
      } else {
        setRainDrops([]);
        setSnowFlakes([]);
      }
    }
  }, [weather]);

  if (loading) {
    return (
      <div className="weather-card loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Getting weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card error">
        <p className="error-text">⚠️ {error}</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="weather-card placeholder">
        <p className="placeholder-text">🌍 Enter a city name to see the weather</p>
      </div>
    );
  }

  const getWeatherIcon = (condition) => {
    const iconProps = { size: 32, className: "weather-icon" };
    
    if (condition.includes('rain')) return <CloudRain {...iconProps} />;
    if (condition.includes('snow')) return <CloudSnow {...iconProps} />;
    if (condition.includes('cloud')) return <Cloud {...iconProps} />;
    return <Sun {...iconProps} />;
  };

  const getWeatherImage = (condition) => {
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return 'https://images.pexels.com/photos/1463530/pexels-photo-1463530.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    if (condition.includes('snow')) {
      return 'https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    if (condition.includes('cloud') || condition.includes('overcast')) {
      return 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    if (condition.includes('clear')) {
      return 'https://images.pexels.com/photos/281260/pexels-photo-281260.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze')) {
      return 'https://images.pexels.com/photos/1367192/pexels-photo-1367192.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    if (condition.includes('thunder') || condition.includes('storm')) {
      return 'https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
    }
    return 'https://images.pexels.com/photos/281260/pexels-photo-281260.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop';
  };

  const condition = weather.weather[0].main.toLowerCase();

  return (
    <div className="weather-card">
      {/* Weather animations */}
      {condition.includes('rain') && (
        <div className="rain-animation">
          {rainDrops.map(drop => (
            <div
              key={drop.id}
              className="rain-drop"
              style={{
                left: `${drop.left}%`,
                animationDelay: `${drop.delay}s`,
                animationDuration: `${drop.duration}s`
              }}
            />
          ))}
        </div>
      )}
      
      {condition.includes('snow') && (
        <div className="snow-animation">
          {snowFlakes.map(flake => (
            <div
              key={flake.id}
              className="snow-flake"
              style={{
                left: `${flake.left}%`,
                animationDelay: `${flake.delay}s`,
                animationDuration: `${flake.duration}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="weather-header">
        <h2 className="city-name">{weather.name}</h2>
        <p className="country-name">{weather.sys.country}</p>
      </div>
      
      <div className="weather-main">
        <div className="weather-image-container">
          <img 
            src={getWeatherImage(condition)} 
            alt={`${condition} weather`}
            className="weather-image"
          />
          <div className="weather-overlay">
            {getWeatherIcon(condition)}
          </div>
        </div>
        
        <div className="weather-info">
          <div className="temperature-display">
            <span className="temperature">{Math.round(weather.main.temp)}</span>
            <span className="temperature-unit">°C</span>
          </div>
          <p className="weather-description">{weather.weather[0].description}</p>
          <p className="feels-like">Feels like {Math.round(weather.main.feels_like)}°C</p>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <Droplets size={24} className="detail-icon" />
          <div className="detail-label">Humidity</div>
          <div className="detail-value">{weather.main.humidity}%</div>
        </div>
        <div className="detail-card">
          <Wind size={24} className="detail-icon" />
          <div className="detail-label">Wind Speed</div>
          <div className="detail-value">{weather.wind.speed} m/s</div>
        </div>
        <div className="detail-card">
          <Thermometer size={24} className="detail-icon" />
          <div className="detail-label">Pressure</div>
          <div className="detail-value">{weather.main.pressure} hPa</div>
        </div>
        <div className="detail-card">
          <Eye size={24} className="detail-icon" />
          <div className="detail-label">Visibility</div>
          <div className="detail-value">{weather.visibility ? (weather.visibility / 1000).toFixed(1) : 'N/A'} km</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
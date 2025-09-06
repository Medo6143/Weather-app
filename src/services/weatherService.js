import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '3664df91088345fea5692258230911';
const API_URL = import.meta.env.VITE_WEATHER_API_URL || 'https://api.weatherapi.com/v1/current.json';

console.log('Using WeatherAPI.com');
console.log('API Key:', API_KEY);
console.log('API URL:', API_URL);

export const getWeatherByCity = async (cityName) => {
  try {
    const params = {
      key: API_KEY,
      q: cityName,
      aqi: 'no'
    };
    
    console.log('Making request with params:', params);
    console.log('Full URL:', `${API_URL}?key=${API_KEY}&q=${cityName}&aqi=no`);
    
    const response = await axios.get(API_URL, { params });
    
    console.log('WeatherAPI Response:', response.data);
    
    // Transform WeatherAPI response to match our component structure
    const weatherData = {
      name: response.data.location.name,
      sys: {
        country: response.data.location.country
      },
      main: {
        temp: response.data.current.temp_c,
        feels_like: response.data.current.feelslike_c,
        humidity: response.data.current.humidity,
        pressure: response.data.current.pressure_mb
      },
      weather: [{
        main: response.data.current.condition.text,
        description: response.data.current.condition.text.toLowerCase(),
        icon: response.data.current.condition.icon
      }],
      wind: {
        speed: response.data.current.wind_kph / 3.6 // Convert km/h to m/s
      },
      visibility: response.data.current.vis_km * 1000 // Convert km to meters
    };
    
    return weatherData;
  } catch (error) {
    console.error('WeatherAPI Error:', error);
    console.error('Error Response:', error.response?.data);
    console.error('Error Status:', error.response?.status);
    
    if (error.response) {
      switch (error.response.status) {
        case 400:
          if (error.response.data?.error?.code === 1006) {
            throw new Error(`City "${cityName}" not found. Please check the spelling and try again.`);
          }
          throw new Error(`Invalid request: ${error.response.data?.error?.message || error.message}`);
        case 401:
          throw new Error(`Invalid API key: ${API_KEY}. Please check your weather service configuration.`);
        case 403:
          throw new Error('API key quota exceeded or access denied. Please check your WeatherAPI account.');
        default:
          throw new Error(`Weather service error (${error.response.status}): ${error.response.data?.error?.message || error.message}`);
      }
    } else if (error.request) {
      throw new Error('Unable to connect to weather service. Please check your internet connection.');
    } else {
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }
};

// Helper function to get weather icon URL from WeatherAPI
export const getWeatherIconUrl = (iconPath) => {
  return `https:${iconPath}`;
};
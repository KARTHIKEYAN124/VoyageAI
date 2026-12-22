import React, { useState, useEffect } from 'react';

interface WeatherInfo {
  temperature: number;
  weatherDescription: string;
  windSpeed: number;
  humidity: number;
  precipitation: number;
  uvIndex: number;
}

interface WeatherDisplayProps {
  lat?: number;
  lon?: number;
  city?: string;
}

export const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ lat, lon, city }) => {
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cityCoordinates: Record<string, [number, number]> = {
    berlin: [52.5200, 13.4050],
    amsterdam: [52.3676, 4.9041],
    barcelona: [41.3851, 2.1734],
    paris: [48.8566, 2.3522],
    rome: [41.9028, 12.4964],
    london: [51.5074, -0.1278],
    tokyo: [35.6762, 139.6503],
    newyork: [40.7128, -74.0060],
    dubai: [25.2048, 55.2708],
    sydney: [-33.8688, 151.2093],
    bangkok: [13.7563, 100.5018],
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const coordinates = lat && lon ? [lat, lon] : cityCoordinates[city?.toLowerCase() || 'london'];
        
        if (!coordinates) {
          setError('City not found');
          return;
        }

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates[0]}&longitude=${coordinates[1]}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,precipitation,uv_index&temperature_unit=celsius`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (!data.current) {
          setError('Could not fetch weather');
          return;
        }

        const current = data.current;
        const weatherDescriptions: Record<number, string> = {
          0: 'Clear sky ☀️',
          1: 'Mainly clear 🌤️',
          2: 'Partly cloudy ⛅',
          3: 'Overcast ☁️',
          45: 'Foggy 🌫️',
          51: 'Light drizzle 🌦️',
          53: 'Moderate drizzle 🌧️',
          55: 'Dense drizzle 🌧️',
          61: 'Slight rain 🌧️',
          63: 'Moderate rain 🌧️',
          65: 'Heavy rain ⛈️',
          71: 'Slight snow ❄️',
          73: 'Moderate snow ❄️',
          75: 'Heavy snow ❄️',
          80: 'Rain showers 🌧️',
          81: 'Heavy rain showers ⛈️',
          82: 'Violent rain showers ⛈️',
          85: 'Snow showers ❄️',
          86: 'Heavy snow showers ❄️',
          95: 'Thunderstorm ⛈️',
          96: 'Thunderstorm with hail ⛈️',
          99: 'Severe thunderstorm ⛈️',
        };

        setWeather({
          temperature: current.temperature_2m,
          weatherDescription: weatherDescriptions[current.weather_code] || 'Unknown',
          windSpeed: current.wind_speed_10m,
          humidity: current.relative_humidity_2m,
          precipitation: current.precipitation,
          uvIndex: current.uv_index,
        });
        setError(null);
      } catch (err) {
        setError('Weather service unavailable');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 300000);
    return () => clearInterval(interval);
  }, [lat, lon, city]);

  if (loading) {
    return <div style={{ padding: '1rem', textAlign: 'center', color: '#6b7280' }}>⏳ Loading weather...</div>;
  }

  if (error || !weather) {
    return <div style={{ padding: '1rem', textAlign: 'center', color: '#ef4444', fontSize: '0.9rem' }}>⚠️ {error || 'Weather unavailable'}</div>;
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '1.5rem',
      borderRadius: '1rem',
      marginBottom: '1.5rem'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>🌤️ Current Weather</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{weather.temperature}°C</div>
          <div style={{ fontSize: '0.95rem', opacity: 0.9 }}>{weather.weatherDescription}</div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem' }}>
          <div>💨 Wind: {weather.windSpeed}km/h</div>
          <div>💧 Humidity: {weather.humidity}%</div>
          <div>🌧️ Rain: {weather.precipitation}mm</div>
          <div>☀️ UV: {weather.uvIndex}</div>
        </div>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.2)',
        padding: '0.75rem',
        borderRadius: '0.5rem',
        fontSize: '0.85rem',
        lineHeight: '1.4'
      }}>
        {weather.temperature > 30 && '🔥 Very hot! Indoor activities recommended.'}
        {weather.temperature < 5 && '❄️ Very cold! Prioritize heated indoor attractions.'}
        {weather.precipitation > 0 && '🌧️ Rainy weather. Consider indoor museums and covered attractions.'}
        {weather.weatherDescription.includes('Clear') && '☀️ Perfect day for outdoor sightseeing!'}
        {weather.weatherDescription.includes('thunderstorm') && '⚠️ Severe weather. Stay indoors!'}
      </div>
    </div>
  );
};

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  weatherDescription: string;
  windSpeed: number;
  humidity: number;
  precipitation: number;
  uvIndex: number;
}

export interface WeatherCondition {
  type: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'hot' | 'cold';
  severity: 'low' | 'medium' | 'high';
  recommendation: string;
}

// WMO Weather interpretation codes
const WEATHER_DESCRIPTIONS: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

async function fetchWeatherFromOpenMeteo(lat: number, lon: number): Promise<WeatherData> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,precipitation,uv_index&temperature_unit=celsius`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.current) {
      throw new Error('No weather data');
    }

    const current = data.current;
    return {
      temperature: current.temperature_2m,
      weatherCode: current.weather_code,
      weatherDescription: WEATHER_DESCRIPTIONS[current.weather_code] || 'Unknown',
      windSpeed: current.wind_speed_10m,
      humidity: current.relative_humidity_2m,
      precipitation: current.precipitation,
      uvIndex: current.uv_index,
    };
  } catch (error) {
    console.error('Weather API error:', error);
    // Return default weather
    return {
      temperature: 20,
      weatherCode: 1,
      weatherDescription: 'Clear sky',
      windSpeed: 5,
      humidity: 60,
      precipitation: 0,
      uvIndex: 5,
    };
  }
}

export function analyzeWeatherConditions(weather: WeatherData): WeatherCondition[] {
  const conditions: WeatherCondition[] = [];

  // Temperature-based conditions
  if (weather.temperature > 30) {
    conditions.push({
      type: 'hot',
      severity: weather.temperature > 35 ? 'high' : 'medium',
      recommendation: 'Prefer indoor attractions, water activities, or early morning/evening outdoor visits',
    });
  } else if (weather.temperature < 5) {
    conditions.push({
      type: 'cold',
      severity: weather.temperature < -5 ? 'high' : 'medium',
      recommendation: 'Prioritize indoor museums, galleries, and covered attractions',
    });
  }

  // Rain/precipitation-based conditions
  if (weather.precipitation > 0 || [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weather.weatherCode)) {
    conditions.push({
      type: 'rainy',
      severity: weather.precipitation > 10 ? 'high' : 'medium',
      recommendation: 'Focus on indoor attractions: museums, galleries, shopping, cafes',
    });
  }

  // Snow
  if ([71, 73, 75, 85, 86].includes(weather.weatherCode)) {
    conditions.push({
      type: 'snowy',
      severity: 'high',
      recommendation: 'Visit indoor attractions or winter activities',
    });
  }

  // Storm
  if ([95, 96, 99].includes(weather.weatherCode)) {
    conditions.push({
      type: 'stormy',
      severity: 'high',
      recommendation: 'Stay indoors! Visit museums, shopping centers, or entertainment venues',
    });
  }

  // Clear sunny
  if ([0, 1].includes(weather.weatherCode)) {
    conditions.push({
      type: 'sunny',
      severity: 'low',
      recommendation: 'Perfect for outdoor attractions, parks, landmarks, and sightseeing',
    });
  }

  // Cloudy
  if ([2, 3].includes(weather.weatherCode)) {
    conditions.push({
      type: 'cloudy',
      severity: 'low',
      recommendation: 'Great for mixed indoor/outdoor activities',
    });
  }

  return conditions;
}

export function getSuitabilityScore(activityCategory: string, weatherData: WeatherData): number {
  let score = 50; // Base score

  const categoryWeatherMap: Record<string, Record<string, number>> = {
    outdoor: {
      sunny: 100,
      cloudy: 70,
      rainy: 20,
      snowy: 30,
      stormy: 10,
      hot: 40,
      cold: 30,
    },
    nature: {
      sunny: 95,
      cloudy: 75,
      rainy: 25,
      snowy: 35,
      stormy: 15,
      hot: 45,
      cold: 35,
    },
    landmarks: {
      sunny: 90,
      cloudy: 70,
      rainy: 40,
      snowy: 50,
      stormy: 20,
      hot: 50,
      cold: 40,
    },
    museums: {
      sunny: 60,
      cloudy: 70,
      rainy: 95,
      snowy: 90,
      stormy: 100,
      hot: 90,
      cold: 80,
    },
    culture: {
      sunny: 70,
      cloudy: 75,
      rainy: 85,
      snowy: 80,
      stormy: 85,
      hot: 80,
      cold: 75,
    },
    food: {
      sunny: 70,
      cloudy: 75,
      rainy: 90,
      snowy: 85,
      stormy: 90,
      hot: 60,
      cold: 85,
    },
  };

  const weatherConditions = analyzeWeatherConditions(weatherData);
  const categoryScores = categoryWeatherMap[activityCategory] || categoryWeatherMap.landmarks;

  for (const condition of weatherConditions) {
    if (categoryScores[condition.type]) {
      score = Math.max(score, categoryScores[condition.type]);
    }
  }

  // Adjust for extreme temperatures
  if (weatherData.temperature > 35 || weatherData.temperature < -5) {
    if (categoryScores.hot === undefined || categoryScores.cold === undefined) {
      score *= 0.7;
    }
  }

  return Math.min(100, score);
}

export { fetchWeatherFromOpenMeteo };

interface WeatherData {
  temperature: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  precipitation: number;
}

// Mock weather service that generates realistic weather data based on location
const generateMockWeatherData = (lat: number, lon: number): WeatherData => {
  // Generate semi-realistic weather data based on latitude
  // This is a simplified model for demonstration purposes
  const isNorthern = lat > 0;
  const absLat = Math.abs(lat);
  
  // Base temperature varies by latitude (warmer at equator, cooler at poles)
  const baseTemp = 30 - (absLat * 0.5);
  const randomVariation = Math.random() * 10 - 5;
  const temperature = Math.round(baseTemp + randomVariation);

  // Humidity tends to be higher near equator
  const baseHumidity = 80 - (absLat * 0.8);
  const humidity = Math.round(baseHumidity + (Math.random() * 20 - 10));

  // Pressure varies slightly around standard atmospheric pressure
  const pressure = Math.round(1013 + (Math.random() * 40 - 20));

  // Wind speed tends to be higher at higher latitudes
  const baseWindSpeed = 10 + (absLat * 0.3);
  const wind_speed = Math.round(baseWindSpeed + (Math.random() * 20));

  // Precipitation is random but more likely in certain conditions
  const basePrecipitation = Math.random() * 5;
  const precipitation = humidity > 70 ? basePrecipitation * 2 : basePrecipitation;

  const weatherData = {
    temperature,
    humidity: Math.min(100, Math.max(0, humidity)), // Ensure humidity is between 0-100
    pressure,
    wind_speed,
    precipitation: Math.round(precipitation * 10) / 10,
  };

  // Log the generated data for debugging
  console.log('Location:', { lat, lon });
  console.log('Generated weather data:', weatherData);

  return weatherData;
};

export const getWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
  console.log('getWeatherData called with:', { lat, lon });
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  try {
    const weatherData = generateMockWeatherData(lat, lon);
    console.log('Returning weather data:', weatherData);
    return weatherData;
  } catch (error) {
    console.error('Error generating weather data:', error);
    throw error;
  }
};

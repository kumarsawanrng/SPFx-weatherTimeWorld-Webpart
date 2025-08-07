import { IWeatherData, ITimezoneData } from '../interfaces/IWeatherTimeWorldInterfaces';

export class WeatherService {
  // private static readonly API_KEY = 'demo_key'; // Replace with actual API key
  // private static readonly BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  public static async getWeatherForTimezones(timezones: ITimezoneData[]): Promise<ITimezoneData[]> {
    const promises = timezones.map(async (timezone) => {
      // Use the actual city name from the original city data, not the timezone mapping
      let cityName = timezone.name;
      
      // Extract just the city name if it's in "City, Country" format
      if (cityName.indexOf(',') !== -1) {
        cityName = cityName.split(',')[0].trim();
      }
      
      const weather = await this.getCurrentWeather(cityName);
      return {
        ...timezone,
        weather
      };
    });

    return Promise.all(promises);
  }

  public static async getCurrentWeather(city: string = 'London'): Promise<IWeatherData | undefined> {
    try {
      // For demo purposes, return mock data instead of making actual API call
      // In production, uncomment the API call and use a real API key
      
      /* 
      const response = await axios.get(`${this.BASE_URL}?q=${city}&appid=${this.API_KEY}&units=metric`);
      const data = response.data;
      
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed),
        feelsLike: Math.round(data.main.feels_like)
      };
      */

      // Mock data for demo - comprehensive weather patterns for different cities
      const weatherPatterns: { [key: string]: Partial<IWeatherData> } = {
        // North America
        'New York': { temperature: 22, condition: 'Cloudy' },
        'Los Angeles': { temperature: 26, condition: 'Sunny' },
        'Toronto': { temperature: 20, condition: 'Mild' },
        'Mexico City': { temperature: 21, condition: 'Pleasant' },
        'Vancouver': { temperature: 18, condition: 'Rainy' },
        'Chicago': { temperature: 19, condition: 'Windy' },
        'Miami': { temperature: 29, condition: 'Hot & Humid' },
        
        // Europe
        'London': { temperature: 15, condition: 'Rainy' },
        'Paris': { temperature: 18, condition: 'Cloudy' },
        'Berlin': { temperature: 16, condition: 'Cool' },
        'Moscow': { temperature: 8, condition: 'Cold' },
        'Rome': { temperature: 24, condition: 'Warm' },
        'Madrid': { temperature: 25, condition: 'Sunny' },
        'Amsterdam': { temperature: 17, condition: 'Overcast' },
        'Stockholm': { temperature: 12, condition: 'Chilly' },
        'Zurich': { temperature: 14, condition: 'Fresh' },
        
        // Asia
        'Tokyo': { temperature: 28, condition: 'Sunny' },
        'Kyoto': { temperature: 26, condition: 'Partly Cloudy' },
        'Osaka': { temperature: 27, condition: 'Warm' },
        'Mumbai': { temperature: 32, condition: 'Hot & Humid' },
        'Kolkata': { temperature: 30, condition: 'Monsoon' },
        'Delhi': { temperature: 35, condition: 'Very Hot' },
        'Bangalore': { temperature: 25, condition: 'Pleasant' },
        'Chennai': { temperature: 33, condition: 'Hot' },
        'Singapore': { temperature: 32, condition: 'Tropical' },
        'Hong Kong': { temperature: 30, condition: 'Humid' },
        'Shanghai': { temperature: 24, condition: 'Mild' },
        'Beijing': { temperature: 22, condition: 'Dry' },
        'Seoul': { temperature: 19, condition: 'Cool' },
        'Bangkok': { temperature: 34, condition: 'Hot & Humid' },
        'Jakarta': { temperature: 31, condition: 'Tropical' },
        'Dubai': { temperature: 38, condition: 'Desert Hot' },
        'Doha': { temperature: 36, condition: 'Arid' },
        'Tel Aviv': { temperature: 27, condition: 'Mediterranean' },
        
        // Oceania
        'Sydney': { temperature: 25, condition: 'Partly Cloudy' },
        'Melbourne': { temperature: 20, condition: 'Variable' },
        'Brisbane': { temperature: 28, condition: 'Subtropical' },
        'Perth': { temperature: 24, condition: 'Dry' },
        'Auckland': { temperature: 19, condition: 'Mild' },
        
        // South America
        'São Paulo': { temperature: 23, condition: 'Warm' },
        'Rio de Janeiro': { temperature: 28, condition: 'Tropical' },
        'Buenos Aires': { temperature: 20, condition: 'Temperate' },
        'Lima': { temperature: 22, condition: 'Coastal' },
        'Bogotá': { temperature: 18, condition: 'Mountain Cool' },
        
        // Africa
        'Cairo': { temperature: 33, condition: 'Hot & Dry' },
        'Cape Town': { temperature: 21, condition: 'Mediterranean' },
        'Lagos': { temperature: 30, condition: 'Tropical' },
        'Nairobi': { temperature: 23, condition: 'Highland' },
        'Casablanca': { temperature: 24, condition: 'Coastal' }
      };

      const pattern = weatherPatterns[city] || {};
      
      // If no predefined pattern exists, generate unique weather based on city name
      let temperature: number;
      let condition: string;
      
      if (pattern.temperature !== undefined && pattern.condition !== undefined) {
        temperature = pattern.temperature;
        condition = pattern.condition;
      } else {
        // Generate deterministic but unique weather based on city name
        const cityHash = WeatherService.simpleStringHash(city);
        temperature = 10 + (cityHash % 30); // Temperature between 10-39°C
        
        const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Overcast', 'Clear', 'Windy', 'Mild'];
        condition = conditions[cityHash % conditions.length];
      }
      
      return {
        location: city,
        temperature: temperature,
        condition: condition,
        icon: '01d',
        humidity: Math.round(Math.random() * 40 + 30), // 30-70%
        windSpeed: Math.round(Math.random() * 20 + 5), // 5-25 km/h
        feelsLike: temperature + Math.round(Math.random() * 6 - 3)
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      return undefined;
    }
  }

  private static simpleStringHash(str: string): number {
    let hash = 0;
    if (str.length === 0) return hash;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
}

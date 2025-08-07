export class WeatherIconService {
  public static getWeatherIcon(condition: string): string {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.indexOf('sunny') !== -1 || conditionLower.indexOf('clear') !== -1) {
      return '☀️';
    } else if (conditionLower.indexOf('partly cloudy') !== -1 || conditionLower.indexOf('partly sunny') !== -1) {
      return '⛅';
    } else if (conditionLower.indexOf('cloudy') !== -1 || conditionLower.indexOf('overcast') !== -1) {
      return '☁️';
    } else if (conditionLower.indexOf('rain') !== -1 || conditionLower.indexOf('shower') !== -1) {
      return '🌧️';
    } else if (conditionLower.indexOf('thunderstorm') !== -1 || conditionLower.indexOf('storm') !== -1) {
      return '⛈️';
    } else if (conditionLower.indexOf('snow') !== -1 || conditionLower.indexOf('blizzard') !== -1) {
      return '❄️';
    } else if (conditionLower.indexOf('fog') !== -1 || conditionLower.indexOf('mist') !== -1) {
      return '🌫️';
    } else if (conditionLower.indexOf('wind') !== -1) {
      return '💨';
    } else if (conditionLower.indexOf('hot') !== -1) {
      return '🌡️';
    } else if (conditionLower.indexOf('cold') !== -1) {
      return '🥶';
    } else {
      return '🌤️'; // Default partly cloudy
    }
  }

  public static getTemperatureIcon(temperature: number): string {
    if (temperature >= 35) {
      return '🔥'; // Very hot
    } else if (temperature >= 25) {
      return '☀️'; // Hot
    } else if (temperature >= 15) {
      return '🌤️'; // Mild
    } else if (temperature >= 5) {
      return '🌥️'; // Cool
    } else if (temperature >= 0) {
      return '❄️'; // Cold
    } else {
      return '🧊'; // Freezing
    }
  }
}

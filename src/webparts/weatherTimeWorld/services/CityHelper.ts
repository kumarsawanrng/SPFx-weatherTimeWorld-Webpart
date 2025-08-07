import { ICityOption } from '../interfaces/IWeatherTimeWorldInterfaces';

export class CityService {
  private static cachedCities: ICityOption[] | undefined = undefined;

  public static getAllCities(): ICityOption[] {
    if (this.cachedCities) {
      return this.cachedCities;
    }

    const cities: ICityOption[] = [
      { label: 'London', value: 'london', timezone: 'Europe/London', country: 'United Kingdom' },
      { label: 'New York', value: 'new_york', timezone: 'America/New_York', country: 'United States' },
      { label: 'Tokyo', value: 'tokyo', timezone: 'Asia/Tokyo', country: 'Japan' },
      { label: 'Mumbai', value: 'mumbai', timezone: 'Asia/Kolkata', country: 'India' },
      { label: 'Kolkata', value: 'kolkata', timezone: 'Asia/Kolkata', country: 'India' },
      { label: 'Kyoto', value: 'kyoto', timezone: 'Asia/Tokyo', country: 'Japan' },
      { label: 'Sydney', value: 'sydney', timezone: 'Australia/Sydney', country: 'Australia' }
    ];

    this.cachedCities = cities;
    return cities;
  }

  public static searchCities(searchTerm: string): ICityOption[] {
    const allCities = this.getAllCities();
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return allCities.filter(function(city) {
      return city.label.toLowerCase().indexOf(lowerSearchTerm) !== -1 ||
             city.country.toLowerCase().indexOf(lowerSearchTerm) !== -1;
    }).slice(0, 50);
  }

  public static getCityByValue(value: string): ICityOption | undefined {
    const allCities = this.getAllCities();
    const found = allCities.filter(function(city) {
      return city.value === value;
    });
    return found.length > 0 ? found[0] : undefined;
  }

  public static getCityByTimezone(timezone: string): ICityOption | undefined {
    const allCities = this.getAllCities();
    const found = allCities.filter(function(city) {
      return city.timezone === timezone;
    });
    return found.length > 0 ? found[0] : undefined;
  }

  public static getDefaultCities(): ICityOption[] {
    const defaultCityNames = ['London', 'New York', 'Tokyo', 'Sydney'];
    const allCities = this.getAllCities();
    
    return defaultCityNames.map(function(cityName) {
      const found = allCities.filter(function(city) {
        return city.label.toLowerCase() === cityName.toLowerCase();
      });
      return found.length > 0 ? found[0] : undefined;
    }).filter(function(city) {
      return city !== undefined;
    }) as ICityOption[];
  }
}

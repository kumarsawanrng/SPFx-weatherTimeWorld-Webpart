export interface IWeatherTimeWorldProps {
  description: string;
  isDarkTheme: boolean;
  environmentMessage: string;
  hasTeamsContext: boolean;
  userDisplayName: string;
  selectedCities: string[]; // Array of city values
  refreshInterval: number;
}

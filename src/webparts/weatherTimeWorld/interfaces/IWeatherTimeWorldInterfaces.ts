export interface ICityOption {
  label: string;
  value: string;
  timezone: string;
  country: string;
}

export interface ITimezoneData {
  name: string;
  timezone: string;
  time: string;
  date: string;
  day: string;
  weather?: IWeatherData;
  originalCity?: ICityOption;
}

export interface IWeatherData {
  location: string;
  temperature: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

export interface IWeatherTimeWorldState {
  timezones: ITimezoneData[];
  currentTime: Date;
  isLoading: boolean;
  error: string | undefined;
}

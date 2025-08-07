import * as React from 'react';
import styles from './WeatherTimeWorld.module.scss';
import type { IWeatherTimeWorldProps } from './IWeatherTimeWorldProps';
import { IWeatherTimeWorldState, ITimezoneData } from '../interfaces/IWeatherTimeWorldInterfaces';
import { WeatherService } from '../services/WeatherService';
import { CityService } from '../services/CityHelper';
import { WeatherIconService } from '../services/WeatherIconService';

export default class WeatherTimeWorld extends React.Component<IWeatherTimeWorldProps, IWeatherTimeWorldState> {
  private _interval: number | null = null;

  constructor(props: IWeatherTimeWorldProps) {
    super(props);
    
    this.state = {
      timezones: [],
      currentTime: new Date(),
      isLoading: true,
      error: undefined
    };
  }

  public componentDidMount(): void {
    this._loadData().catch(() => {
      // Error handling is done within _loadData
    });
    this._startTimer();
  }

  public componentWillUnmount(): void {
    if (this._interval) {
      clearInterval(this._interval);
    }
  }

  public componentDidUpdate(prevProps: IWeatherTimeWorldProps): void {
    if (JSON.stringify(prevProps.selectedCities) !== JSON.stringify(this.props.selectedCities)) {
      this._loadData().catch(() => {
        // Error handling is done within _loadData
      });
    }
  }

  private _startTimer = (): void => {
    this._interval = setInterval(() => {
      // Update time for existing timezones, keeping original city data and weather
      const updatedTimezones = this.state.timezones.map(tz => {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        const timeFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz.timezone,
          year: 'numeric',
          month: 'short',
          day: '2-digit'
        });
        const dayFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: tz.timezone,
          weekday: 'long'
        });
        
        return {
          ...tz,
          time: formatter.format(now),
          date: timeFormatter.format(now),
          day: dayFormatter.format(now)
        };
      });
      
      this.setState({
        currentTime: new Date(),
        timezones: updatedTimezones
      });
    }, 1000);
  };

  private _loadData = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true, error: undefined });
      
      // Get city data and convert to timezone data with original city info
      const cityTimezoneData = this.props.selectedCities.map(cityValue => {
        const city = CityService.getCityByValue(cityValue);
        if (!city) return null;
        
        return {
          city: city,
          timezone: city.timezone
        };
      }).filter(item => item !== null);
      
      const timezoneData = cityTimezoneData.map(item => {
        if (!item) return null;
        
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: item.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        const timeFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: item.timezone,
          year: 'numeric',
          month: 'short',
          day: '2-digit'
        });
        const dayFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: item.timezone,
          weekday: 'long'
        });
        
        return {
          name: `${item.city.label}, ${item.city.country}`,
          timezone: item.timezone,
          time: formatter.format(now),
          date: timeFormatter.format(now),
          day: dayFormatter.format(now),
          originalCity: item.city
        };
      }).filter(tz => tz !== null) as ITimezoneData[];
      
      const timezonesWithWeather = await WeatherService.getWeatherForTimezones(timezoneData);

      this.setState({
        timezones: timezonesWithWeather,
        isLoading: false
      });
    } catch (error) {
      console.error('Failed to load data:', error);
      this.setState({
        error: 'Failed to load data',
        isLoading: false
      });
    }
  };

  private _renderTimezoneCard = (timezone: ITimezoneData): React.ReactElement => {
    // Get the city name from the original selection, not by timezone lookup
    const city = timezone.originalCity || CityService.getCityByTimezone(timezone.timezone);
    const displayName = city ? `${city.label}, ${city.country}` : timezone.name;
    
    return (
      <div key={timezone.timezone} className={styles.timezoneCard}>
        {/* Weather Section - Left side (1/3 width) */}
        <div className={styles.weatherSection}>
          {timezone.weather && (
            <>
              <div className={styles.weatherIcon}>
                {WeatherIconService.getWeatherIcon(timezone.weather.condition)}
              </div>
              <div className={styles.temperature}>{timezone.weather.temperature}°C</div>
            </>
          )}
        </div>
        
        {/* Time Section - Right side (2/3 width) */}
        <div className={styles.timeSection}>
          <div className={styles.cityName}>{displayName}</div>
          <div className={styles.digitalTime}>{timezone.time}</div>
          <div className={styles.date}>{timezone.date}</div>
          <div className={styles.day}>{timezone.day}</div>
        </div>
      </div>
    );
  };

  public render(): React.ReactElement<IWeatherTimeWorldProps> {
    const { isDarkTheme, hasTeamsContext } = this.props;
    const { timezones, isLoading, error } = this.state;

    if (error) {
      return (
        <section className={`${styles.weatherTimeWorld} ${hasTeamsContext ? styles.teams : ''}`}>
          <div className={styles.error}>
            <div className={styles.errorIcon}>⚠️</div>
            <div className={styles.errorMessage}>{error}</div>
            <button className={styles.retryButton} onClick={() => this._loadData().catch(() => {
              // Error handling is done within _loadData
            })}>
              Retry
            </button>
          </div>
        </section>
      );
    }

    if (isLoading) {
      return (
        <section className={`${styles.weatherTimeWorld} ${hasTeamsContext ? styles.teams : ''}`}>
          <div className={styles.loading}>
            <div className={styles.loadingSpinner} />
            <div className={styles.loadingText}>Loading world times and weather...</div>
          </div>
        </section>
      );
    }

    return (
      <section className={`${styles.weatherTimeWorld} ${isDarkTheme ? styles.dark : styles.light} ${hasTeamsContext ? styles.teams : ''}`}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.title}>🌍 World Time & Weather</h2>
            <div className={styles.lastUpdated}>
              Last updated: {this.state.currentTime.toLocaleTimeString()}
            </div>
          </div>
          
          <div className={styles.content}>
            <div className={styles.timezonesSection}>
              <div className={styles.timezonesGrid}>
                {timezones.map(this._renderTimezoneCard)}
              </div>
            </div>
            
            {timezones.length === 0 && (
              <div className={styles.noTimezones}>
                <p>No cities selected. Please configure cities in the web part properties.</p>
                <p>You can select up to 5 cities from around the world.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
}

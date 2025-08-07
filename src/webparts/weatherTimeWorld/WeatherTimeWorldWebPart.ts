import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneSlider
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'WeatherTimeWorldWebPartStrings';
import WeatherTimeWorld from './components/WeatherTimeWorld';
import { IWeatherTimeWorldProps } from './components/IWeatherTimeWorldProps';
import { CityService } from './services/CityHelper';

export interface IWeatherTimeWorldWebPartProps {
  description: string;
  selectedCities: string[];
  selectedCitiesText: string;
  refreshInterval: number;
}

export default class WeatherTimeWorldWebPart extends BaseClientSideWebPart<IWeatherTimeWorldWebPartProps> {

  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = '';

  public render(): void {
    const element: React.ReactElement<IWeatherTimeWorldProps> = React.createElement(
      WeatherTimeWorld,
      {
        description: this.properties.description,
        isDarkTheme: this._isDarkTheme,
        environmentMessage: this._environmentMessage,
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName,
        selectedCities: this.properties.selectedCities || ['new_york', 'london', 'tokyo'],
        refreshInterval: this.properties.refreshInterval || 60
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    return this._getEnvironmentMessage().then(message => {
      this._environmentMessage = message;
    });
  }



  private _getEnvironmentMessage(): Promise<string> {
    if (!!this.context.sdks.microsoftTeams) { // running in Teams, office.com or Outlook
      return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
        .then(context => {
          let environmentMessage: string = '';
          switch (context.app.host.name) {
            case 'Office': // running in Office
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
              break;
            case 'Outlook': // running in Outlook
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
              break;
            case 'Teams': // running in Teams
            case 'TeamsModern':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
              break;
            default:
              environmentMessage = strings.UnknownEnvironment;
          }

          return environmentMessage;
        });
    }

    return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    this._isDarkTheme = !!currentTheme.isInverted;
    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }

  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                }),
                PropertyPaneSlider('refreshInterval', {
                  label: 'Refresh Interval (seconds)',
                  min: 30,
                  max: 300,
                  step: 30,
                  value: this.properties.refreshInterval || 60,
                  showValue: true
                })
              ]
            },
            {
              groupName: 'City Selection',
              groupFields: [
                PropertyPaneTextField('selectedCitiesText', {
                  label: 'Selected Cities (comma-separated)',
                  value: this._getCitiesDisplayText(),
                  description: 'Enter city names separated by commas. Available: New York, London, Tokyo, Paris, Sydney, etc.',
                  multiline: true,
                  rows: 3
                })
              ]
            }
          ]
        }
      ]
    };
  }

  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    if (propertyPath === 'selectedCitiesText') {
      this.properties.selectedCities = this._parseCitiesFromText(newValue as string);
      this.render();
    }
    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
  }

  private _getCitiesDisplayText(): string {
    if (!this.properties.selectedCities || this.properties.selectedCities.length === 0) {
      return 'New York, London, Tokyo';
    }
    return this.properties.selectedCities.map(cityValue => {
      const city = CityService.getCityByValue(cityValue);
      return city ? city.label : cityValue;
    }).join(', ');
  }

  private _parseCitiesFromText(text: string): string[] {
    if (!text) return ['new_york', 'london', 'tokyo'];
    
    const cityNames = text.split(',').map(name => name.trim()).filter(name => name.length > 0);
    const cityValues: string[] = [];
    
    for (const cityName of cityNames) {
      // Find matching city
      const cities = CityService.searchCities(cityName);
      if (cities.length > 0) {
        cityValues.push(cities[0].value);
      }
    }
    
    return cityValues.slice(0, 5); // Limit to 5 cities
  }
}

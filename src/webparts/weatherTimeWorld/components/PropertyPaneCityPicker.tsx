import * as React from 'react';
import * as ReactDom from 'react-dom';
import { 
  IPropertyPaneField, 
  PropertyPaneFieldType 
} from '@microsoft/sp-property-pane';
import { ICityOption } from '../interfaces/IWeatherTimeWorldInterfaces';
import { CityService } from '../services/CityHelper';

export interface ICityPickerFieldProps {
  label: string;
  selectedCities: string[];
  onSelectionChanged: (selectedCities: string[]) => void;
}

interface ICityPickerState {
  searchText: string;
  filteredCities: ICityOption[];
  selectedCities: string[];
  showDropdown: boolean;
}

class CityPickerComponent extends React.Component<ICityPickerFieldProps, ICityPickerState> {
  private _searchRef = React.createRef<HTMLInputElement>();

  constructor(props: ICityPickerFieldProps) {
    super(props);
    
    this.state = {
      searchText: '',
      filteredCities: CityService.getAllCities(),
      selectedCities: this.props.selectedCities || [],
      showDropdown: false
    };
  }

  public componentDidUpdate(prevProps: ICityPickerFieldProps): void {
    if (JSON.stringify(prevProps.selectedCities) !== JSON.stringify(this.props.selectedCities)) {
      this.setState({ selectedCities: this.props.selectedCities || [] });
    }
  }

  private _onSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchText = event.target.value;
    const filteredCities = CityService.searchCities(searchText);
    
    this.setState({
      searchText,
      filteredCities,
      showDropdown: true
    });
  };

  private _onCitySelect = (city: ICityOption): void => {
    const { selectedCities } = this.state;
    
    if (selectedCities.length >= 5) {
      alert('You can select maximum 5 cities.');
      return;
    }
    
    if (selectedCities.indexOf(city.value) === -1) {
      const newSelection = [...selectedCities, city.value];
      this.setState({ 
        selectedCities: newSelection,
        searchText: '',
        showDropdown: false
      });
      this.props.onSelectionChanged(newSelection);
    }
  };

  private _removeCity = (cityValue: string): void => {
    const newSelection = this.state.selectedCities.filter(c => c !== cityValue);
    this.setState({ selectedCities: newSelection });
    this.props.onSelectionChanged(newSelection);
  };

  private _onInputFocus = (): void => {
    this.setState({ showDropdown: true });
  };

  private _onInputBlur = (): void => {
    // Delay hiding dropdown to allow for clicks
    setTimeout(() => {
      this.setState({ showDropdown: false });
    }, 200);
  };

  public render(): React.ReactElement {
    const { label } = this.props;
    const { searchText, filteredCities, selectedCities, showDropdown } = this.state;

    const selectedCityObjects = selectedCities.map(cityValue => 
      CityService.getCityByValue(cityValue)
    ).filter((city): city is ICityOption => city !== undefined);

    return (
      <div style={{ margin: '10px 0' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '5px', 
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          {label}
        </label>
        
        {/* Selected Cities */}
        {selectedCityObjects.length > 0 && (
          <div style={{ marginBottom: '10px' }}>
            {selectedCityObjects.map(city => (
              <div key={city.value} style={{
                display: 'inline-block',
                background: '#0078d4',
                color: 'white',
                padding: '4px 8px',
                margin: '2px',
                borderRadius: '4px',
                fontSize: '12px'
              }}>
                {city.label}, {city.country}
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    marginLeft: '5px',
                    cursor: 'pointer'
                  }}
                  onClick={() => this._removeCity(city.value)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
        
        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <input
            ref={this._searchRef}
            type="text"
            value={searchText}
            onChange={this._onSearchChange}
            onFocus={this._onInputFocus}
            onBlur={this._onInputBlur}
            placeholder={selectedCities.length >= 5 ? "Maximum 5 cities selected" : "Type city name..."}
            disabled={selectedCities.length >= 5}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          
          {/* Dropdown */}
          {showDropdown && searchText && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'white',
              border: '1px solid #ccc',
              borderTop: 'none',
              maxHeight: '200px',
              overflowY: 'auto',
              zIndex: 1000
            }}>
              {filteredCities.map(city => (
                <div
                  key={city.value}
                  style={{
                    padding: '8px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee'
                  }}
                  onMouseDown={() => this._onCitySelect(city)}
                  onMouseOver={(e) => {
                    (e.target as HTMLElement).style.background = '#f0f0f0';
                  }}
                  onMouseOut={(e) => {
                    (e.target as HTMLElement).style.background = 'white';
                  }}
                >
                  {city.label}, {city.country}
                </div>
              ))}
              {filteredCities.length === 0 && (
                <div style={{ padding: '8px', color: '#666' }}>
                  No cities found
                </div>
              )}
            </div>
          )}
        </div>
        
        <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
          Selected: {selectedCities.length}/5 cities
        </div>
      </div>
    );
  }
}

export class PropertyPaneCityPicker implements IPropertyPaneField<ICityPickerFieldProps> {
  public type: PropertyPaneFieldType = PropertyPaneFieldType.Custom;
  public targetProperty: string;
  public properties: ICityPickerFieldProps;

  constructor(targetProperty: string, properties: ICityPickerFieldProps) {
    this.targetProperty = targetProperty;
    this.properties = properties;
  }

  public render(elem: HTMLElement): void {
    const element = React.createElement(CityPickerComponent, {
      ...this.properties
    });
    ReactDom.render(element, elem);
  }

  public onDispose(elem: HTMLElement): void {
    ReactDom.unmountComponentAtNode(elem);
  }
}

export function PropertyPaneCityPickerField(targetProperty: string, properties: ICityPickerFieldProps): PropertyPaneCityPicker {
  return new PropertyPaneCityPicker(targetProperty, properties);
}

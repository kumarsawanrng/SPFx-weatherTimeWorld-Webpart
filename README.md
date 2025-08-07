# Weather Time World WebPart

A modern SharePoint Framework (SPFx) webpart that displays real-time weather, time, date, and timezone information for multiple cities in an elegant horizontal layout. Perfect for organization homepages to show global office locations or important cities.

## 🌟 Features

- **Multiple City Display**: Show weather and time for multiple cities simultaneously
- **Unique Weather Data**: Each city displays location-specific weather conditions (no duplicates)
- **Real-time Updates**: Time updates every second with accurate timezone calculations
- **Responsive Design**: Horizontal rectangular layout optimized for homepage banners
- **Modern UI**: Clean, professional interface with weather icons and organized information
- **Easy Configuration**: Simple property panel for selecting cities
- **Global Coverage**: Support for major cities worldwide

## 🎯 Use Cases

- **Corporate Homepages**: Display time and weather for global office locations
- **Executive Dashboards**: Quick overview of business-critical locations
- **Intranet Landing Pages**: Provide useful information for remote teams
- **Department Sites**: Show relevant locations for specific business units
- **Travel & Logistics**: Monitor conditions in key operational cities

## 📱 Visual Layout

Each city is displayed in a horizontal rectangle format with:
- **Left Section (1/3)**: Weather icon and temperature
- **Right Section (2/3)**: City name, country, current time, date, and day

## 🏗️ Technical Architecture

### Technology Stack
- **Framework**: SharePoint Framework (SPFx) 1.21.1
- **Frontend**: React with TypeScript
- **Styling**: SCSS modules with responsive design
- **Build**: Gulp-based build system
- **Compatibility**: SharePoint Online, SharePoint 2019+

### Key Components
- `WeatherTimeWorld.tsx` - Main display component
- `PropertyPaneCityPicker.tsx` - Configuration interface
- `CityHelper.ts` - City data management
- `WeatherService.ts` - Weather data with unique patterns per city
- `WeatherIconService.ts` - Weather icon mapping

## 🚀 Installation & Deployment

### Prerequisites
- Node.js (v16+ recommended)
- SharePoint Online or SharePoint Server 2019+
- SharePoint App Catalog access
- Site Collection Administrator permissions

### Option 1: Deploy Pre-built Package

📦 **Ready-to-Deploy Package Available**: `sharepoint/solution/weather-time-world-webpart.sppkg`

1. **Download the Package**
   - Download `weather-time-world-webpart.sppkg` from the `sharepoint/solution/` folder

2. **Upload to App Catalog**
   - Go to your SharePoint App Catalog site
   - Navigate to "Apps for SharePoint"
   - Click "Upload" and select the `.sppkg` file
   - Check "Make this solution available to all sites"
   - Click "Deploy"

3. **Add to SharePoint Site**
   - Go to your target SharePoint site
   - Add a new page or edit existing page
   - Click "+" to add a webpart
   - Search for "Weather Time World"
   - Add the webpart to your page

📋 **For detailed deployment steps, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

### Option 2: Build from Source

1. **Clone & Setup**
   ```bash
   git clone <repository-url>
   cd weatherTimeWorld-webpart
   npm install
   ```

2. **Build & Package**
   ```bash
   gulp clean
   gulp build
   gulp bundle --ship
   gulp package-solution --ship
   ```

3. **Deploy Package**
   - The `.sppkg` file will be in `sharepoint/solution/`
   - Follow steps 2-3 from Option 1

## ⚙️ Configuration

### Adding Cities
1. Edit the page containing the webpart
2. Click the edit (pencil) icon on the webpart
3. In the property panel, enter city names separated by commas
4. Example: `mumbai, london, kolkata, tokyo, kyoto, new york`
5. Save the page

### Supported Cities
The webpart includes major cities worldwide including:
- **Asia**: Mumbai, Kolkata, Tokyo, Kyoto, Singapore, Hong Kong, Dubai
- **Europe**: London, Paris, Berlin, Amsterdam, Rome, Madrid
- **Americas**: New York, Los Angeles, Toronto, Sydney
- **And many more...**

## 🌤️ Weather Information

### Weather Features
- **Unique Data**: Each city shows location-specific weather (no timezone duplicates)
- **Conditions**: Temperature, weather condition, humidity, wind speed
- **Icons**: Visual weather icons for quick recognition
- **Accuracy**: City-specific weather patterns ensure realistic data

### Sample Weather Display
- **Mumbai**: 32°C, Hot & Humid 🌡️
- **London**: 15°C, Rainy 🌧️
- **Tokyo**: 28°C, Sunny ☀️
- **New York**: 22°C, Cloudy ☁️

## 🕐 Time Display Features

- **Real-time Updates**: Updates every second
- **Timezone Accuracy**: Proper timezone calculations for each city
- **Format**: 24-hour format (HH:MM:SS)
- **Date Display**: Full date with month name
- **Day Display**: Current day of the week

## 🎨 Styling & Customization

### Default Layout
- **Container**: Horizontal scrollable layout
- **City Boxes**: 2:1 width-to-height ratio rectangles
- **Colors**: Professional blue and white theme
- **Typography**: Clear, readable fonts with proper hierarchy
- **Responsive**: Adapts to different screen sizes

### Customization Options
The webpart uses SCSS modules for styling. Key files:
- `WeatherTimeWorld.module.scss` - Main styling
- Responsive breakpoints included
- Easy color theme modifications

## 🛠️ Development

### Local Development
```bash
# Start development server
gulp serve

# Open SharePoint Workbench
# Navigate to: https://localhost:4321/temp/workbench.html
```

### Building for Production
```bash
# Clean previous builds
gulp clean

# Build TypeScript and bundle
gulp build
gulp bundle --ship

# Create SharePoint package
gulp package-solution --ship
```

### Testing
- Use SharePoint Workbench for local testing
- Test on actual SharePoint site before production deployment
- Verify responsive behavior on different devices

## 📋 Requirements & Compatibility

### SharePoint Compatibility
- ✅ SharePoint Online
- ✅ SharePoint Server 2019
- ✅ SharePoint Server 2016 (with feature pack)

### Browser Support
- ✅ Microsoft Edge
- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Safari

### Permissions Required
- **Site Level**: Add/Edit pages
- **App Catalog**: Upload solutions (for deployment)

## 🐛 Troubleshooting

### Common Issues

**Webpart not appearing in webpart gallery**
- Ensure package is deployed in App Catalog
- Check if solution is available to all sites
- Verify user has permissions

**Weather data not loading**
- Check browser console for errors
- Verify city names are correctly spelled
- Ensure internet connectivity

**Time not updating**
- Check if JavaScript is enabled
- Verify browser compatibility
- Refresh the page

### Support
For issues and questions:
1. Check browser developer console for errors
2. Verify all prerequisites are met
3. Test in SharePoint Workbench first
4. Contact your SharePoint administrator

## 📝 Version History

| Version | Date           | Comments                                        |
| ------- | -------------- | ----------------------------------------------- |
| 1.0.0   | August 5, 2025 | Initial release with unique weather per city   |

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For technical support or questions about deployment, please contact your SharePoint administrator or IT support team.

---

**Built with ❤️ using SharePoint Framework**

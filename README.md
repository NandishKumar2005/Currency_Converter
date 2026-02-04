# Currency Converter

A simple, interactive web application that converts currency amounts in real-time using live exchange rates.

## Features

- 🌍 Real-time currency conversion
- 💱 Support for multiple currencies with country flags
- 🎨 Clean and responsive user interface
- ⚡ Fast and lightweight
- 🔄 Swap currency functionality
- 📱 Mobile-friendly design

## Technologies Used

- **HTML5** - Markup structure
- **CSS3** - Styling and layout
- **JavaScript (ES6)** - Functionality and API integration
- **Font Awesome** - Icons
- **Flags API** - Country flags display
- **Exchange Rate API** - Live currency exchange rates

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server installation needed - runs entirely in the browser

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/project_currency_converter.git
   cd project_currency_converter
   ```

2. Open the application:
   - Simply open `index.html` in your web browser, or
   - Use a local server (recommended):
     ```bash
     # Using Python (if installed)
     python -m http.server 8000
     
     # Then navigate to http://localhost:8000
     ```

## Usage

1. Enter the amount you want to convert in the input field
2. Select the source currency from the "FROM" dropdown
3. Select the target currency from the "TO" dropdown
4. Click "Get Exchange Rates" to see the conversion

## Project Structure

```
project_currency_converter/
├── index.html       # Main HTML structure
├── style.css        # Styling
├── currency.js      # Currency conversion logic
├── codes.js         # Currency codes and country mapping
└── README.md        # Documentation
```

## API Used

- [Exchange Rate API](https://www.exchangerate-api.com/) - Provides real-time exchange rate data

## License

This project is open source and available under the MIT License.

## Author

Created as a learning project for web development.

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.

---

**Note:** Exchange rates are fetched from an external API and may have a slight delay. Rates are updated regularly.

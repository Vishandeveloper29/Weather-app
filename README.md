# 🌤️ Weather App

A clean, minimal weather app that fetches real-time weather data for any city using free, no-key APIs.

🔗 **Live Demo:** [vishandeveloper29.github.io/Weather-app](https://vishandeveloper29.github.io/Weather-app/)

---

## Features

- Search weather by city name
- Displays temperature, feels-like temperature, humidity, and wind speed
- Uses free, open-source APIs — no API key required
- Sleek glassmorphism UI with a dark sky theme

---

## Tech Stack

- **HTML** — structure
- **CSS** — custom glassmorphism design with Google Fonts (Outfit + Space Mono)
- **JavaScript** — fetch API for data retrieval
- **[Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)** — city name → coordinates
- **[Open-Meteo Forecast API](https://open-meteo.com/en/docs)** — coordinates → weather data

---

## Project Structure

```
weather-app/
├── index.html     # App markup
├── style.css      # Glassmorphism styling
└── script.js      # Weather fetch logic
```

---

## Getting Started

No build tools or installs needed. Just open `index.html` in your browser:

```bash
# Clone or download the repo, then open:
open index.html
```

Or serve locally with any static server:

```bash
npx serve .
# or
python -m http.server 8080
```

---

## How It Works

1. User enters a city name and clicks **Get Weather**
2. The app calls the **Geocoding API** to resolve the city into latitude/longitude coordinates
3. Those coordinates are passed to the **Forecast API** to retrieve current weather
4. Results are displayed inline: temperature, feels-like, humidity, and wind speed

---

## Weather Data Displayed

| Field | Unit |
|---|---|
| Temperature | °C |
| Feels Like | °C |
| Humidity | % |
| Wind Speed | km/h |

---

## APIs Used

Both APIs are free and require no authentication.

- **Geocoding:** `https://geocoding-api.open-meteo.com/v1/search?name={city}`
- **Weather:** `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,windspeed_10m`

---

## License

MIT — free to use and modify.

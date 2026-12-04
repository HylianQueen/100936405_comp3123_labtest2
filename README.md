# 100936405_comp3123_labtest2 – Weather App

COMP 3123 Full Stack Development I, Lab Test 2  
Zelda Peltier (100936405)

## Description
A React weather app that shows the current weather and a 5 day forecast for any city. It loads Toronto by default, and you can search any city or switch between °C and °F. The background theme changes with the weather condition and day/night.

**Live app:** https://100936405-comp3123-labtest2.vercel.app  
**GitHub:** https://github.com/HylianQueen/100936405_comp3123_labtest2

## API used
[OpenWeatherMap](https://openweathermap.org/) (free plan)
- Current weather: `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={APIkey}&units=metric`
- 5 day / 3 hour forecast: `https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={APIkey}&units=metric`
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## What it shows
City, country, day, date and local time, weather icon, temperature, condition and description, feels like, min/max temp, humidity, air pressure, wind speed and direction, cloudiness, visibility, sunrise and sunset, plus a 5 day forecast.

## React concepts used
- **State:** `useState` for city, units, weather data, loading and error
- **Effects:** `useEffect` fetches data on load and again when the city or units change, and unsubscribes on cleanup
- **Props:** data is passed down to `SearchBar`, `CurrentWeather`, `WeatherDetails`, `DetailRow`, `Forecast` and `ForecastDay`
- **RxJS:** `getWeather$` wraps the axios calls in observables (`from`) and joins them with `forkJoin` and `map`
- **axios** for the API calls

## Setup
1. Clone the repo and open the folder
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your OpenWeatherMap key:
   `VITE_WEATHER_API_KEY=your_key_here`
4. Run `npm run dev` and open the link shown in the terminal

To deploy on Vercel, add `VITE_WEATHER_API_KEY` as an environment variable in the project settings.

## Screenshots
**App on load (Toronto)**
![Toronto](screenshots/1_toronto.jpg)

**Search feature (Tokyo)**
![Tokyo](screenshots/2_tokyo.jpg)

**°C / °F switch**
![Fahrenheit](screenshots/3_fahrenheit.jpg)

**City not found message**
![Error](screenshots/4_error.jpg)

**Hosted on Vercel**
![Vercel](screenshots/6_vercel.jpg)

## Notes and assumptions
- Uses metric units by default; the °C/°F button switches to imperial.
- The forecast picks the reading closest to noon for each day, with that day's min and max.
- A city that is not found shows an error message instead of crashing.
- The API key is kept in a `.env` file that is not pushed to GitHub.

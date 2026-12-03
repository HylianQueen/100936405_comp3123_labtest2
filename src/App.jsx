import { useEffect, useState } from "react";
import { getWeather$ } from "./services/weatherService";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";

const getTheme = (current) =>
{
    if (!current)
    {
        return "theme-clear-day";
    }
    const main = current.weather[0].main.toLowerCase();
    const isNight = current.weather[0].icon.endsWith("n");
    const groups = {
        clear: "clear",
        clouds: "clouds",
        rain: "rain",
        drizzle: "rain",
        thunderstorm: "storm",
        snow: "snow"
    };
    const group = groups[main] || "mist";
    return `theme-${group}-${isNight ? "night" : "day"}`;
};

function App()
{
    const [city, setCity] = useState("Toronto");
    const [units, setUnits] = useState("metric");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() =>
    {
        setLoading(true);
        setError("");
        const subscription = getWeather$(city, units).subscribe({
            next: (data) =>
            {
                setWeather(data);
                setLoading(false);
            },
            error: (err) =>
            {
                const message = err.response?.status === 404
                    ? `City "${city}" not found. Try another search.`
                    : "Could not load weather data. Check your API key or connection.";
                setError(message);
                setLoading(false);
            }
        });
        return () => subscription.unsubscribe();
    }, [city, units]);

    const toggleUnits = () =>
    {
        setUnits(units === "metric" ? "imperial" : "metric");
    };

    return (
        <div className={`app ${getTheme(weather?.current)}`}>
            <header className="app-header">
                <h1>Weather <span>Forecast</span></h1>
                <SearchBar onSearch={setCity} units={units} onToggleUnits={toggleUnits} />
            </header>

            {error && <p className="error">{error}</p>}
            {loading && !weather && <p className="loading">Loading weather...</p>}

            {weather && (
                <main className={`weather-layout ${loading ? "is-loading" : ""}`}>
                    <CurrentWeather current={weather.current} units={units} />
                    <section className="side-panel">
                        <WeatherDetails current={weather.current} units={units} />
                        <Forecast days={weather.forecast} />
                    </section>
                </main>
            )}

            <footer className="app-footer">
                Data from OpenWeatherMap · COMP 3123 Lab Test 2 · Zelda Peltier
            </footer>
        </div>
    );
}

export default App;

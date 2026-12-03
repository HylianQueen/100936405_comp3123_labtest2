import { iconUrl, toLocalDate } from "../services/weatherService";

function CurrentWeather({ current, units })
{
    const local = toLocalDate(current.dt, current.timezone);
    const dayName = local.toLocaleDateString("en-CA", { weekday: "long", timeZone: "UTC" });
    const dateText = local.toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const timeText = local.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
    const symbol = units === "metric" ? "°C" : "°F";
    const weather = current.weather[0];

    return (
        <section className="current-card">
            <h2>{dayName}</h2>
            <p className="date">{dateText} · {timeText} local</p>
            <p className="location">📍 {current.name}, {current.sys.country}</p>
            <img className="main-icon" src={iconUrl(weather.icon)} alt={weather.description} />
            <p className="temp">{Math.round(current.main.temp)}{symbol}</p>
            <p className="condition">{weather.main}</p>
            <p className="description">{weather.description}</p>
        </section>
    );
}

export default CurrentWeather;

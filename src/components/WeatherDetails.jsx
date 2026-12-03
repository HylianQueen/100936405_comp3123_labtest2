import { toLocalDate } from "../services/weatherService";
import DetailRow from "./DetailRow";

const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function WeatherDetails({ current, units })
{
    const symbol = units === "metric" ? "°C" : "°F";
    const windUnit = units === "metric" ? "m/s" : "mph";
    const windDir = directions[Math.round(current.wind.deg / 45) % 8];
    const formatTime = (unix) => toLocalDate(unix, current.timezone)
        .toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

    return (
        <div className="details">
            <DetailRow label="Feels like" value={`${Math.round(current.main.feels_like)}${symbol}`} />
            <DetailRow label="Max temp" value={`${Math.round(current.main.temp_max)}${symbol}`} />
            <DetailRow label="Min temp" value={`${Math.round(current.main.temp_min)}${symbol}`} />
            <DetailRow label="Humidity" value={`${current.main.humidity} %`} />
            <DetailRow label="Air pressure" value={`${current.main.pressure} hPa`} />
            <DetailRow label="Wind" value={`${current.wind.speed} ${windUnit} ${windDir}`} />
            <DetailRow label="Cloudiness" value={`${current.clouds.all} %`} />
            <DetailRow label="Visibility" value={`${(current.visibility / 1000).toFixed(1)} km`} />
            <DetailRow label="Sunrise" value={formatTime(current.sys.sunrise)} />
            <DetailRow label="Sunset" value={formatTime(current.sys.sunset)} />
        </div>
    );
}

export default WeatherDetails;

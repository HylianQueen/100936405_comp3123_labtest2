import { iconUrl, toLocalDate } from "../services/weatherService";

function ForecastDay({ day })
{
    const dayName = toLocalDate(day.dt, day.timezone)
        .toLocaleDateString("en-CA", { weekday: "short", timeZone: "UTC" });

    return (
        <div className="forecast-day">
            <p className="day-name">{dayName}</p>
            <img src={iconUrl(day.icon)} alt={day.description} />
            <p className="day-temp">{Math.round(day.max)}° <span>{Math.round(day.min)}°</span></p>
        </div>
    );
}

export default ForecastDay;

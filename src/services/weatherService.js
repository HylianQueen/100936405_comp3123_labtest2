import axios from "axios";
import { forkJoin, from } from "rxjs";
import { map } from "rxjs/operators";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

export const toLocalDate = (unixSeconds, timezoneSeconds) =>
{
    return new Date((unixSeconds + timezoneSeconds) * 1000);
};

const pickDailyForecast = (forecast) =>
{
    const timezone = forecast.city.timezone;
    const days = {};

    forecast.list.forEach((item) =>
    {
        const local = toLocalDate(item.dt, timezone);
        const key = local.toISOString().slice(0, 10);
        const hour = local.getUTCHours();
        if (!days[key])
        {
            days[key] = { dt: item.dt, min: item.main.temp_min, max: item.main.temp_max, item, gap: Math.abs(hour - 12) };
            return;
        }
        days[key].min = Math.min(days[key].min, item.main.temp_min);
        days[key].max = Math.max(days[key].max, item.main.temp_max);
        if (Math.abs(hour - 12) < days[key].gap)
        {
            days[key].item = item;
            days[key].dt = item.dt;
            days[key].gap = Math.abs(hour - 12);
        }
    });

    return Object.values(days).slice(0, 5).map((day) => ({
        dt: day.dt,
        min: day.min,
        max: day.max,
        icon: day.item.weather[0].icon,
        description: day.item.weather[0].description,
        timezone
    }));
};

export const getWeather$ = (city, units) =>
{
    const params = { q: city, appid: API_KEY, units };
    const current$ = from(axios.get(`${BASE_URL}/weather`, { params }));
    const forecast$ = from(axios.get(`${BASE_URL}/forecast`, { params }));

    return forkJoin([current$, forecast$]).pipe(
        map(([currentRes, forecastRes]) => ({
            current: currentRes.data,
            forecast: pickDailyForecast(forecastRes.data)
        }))
    );
};

import ForecastDay from "./ForecastDay";

function Forecast({ days })
{
    return (
        <div className="forecast">
            {days.map((day) => (
                <ForecastDay key={day.dt} day={day} />
            ))}
        </div>
    );
}

export default Forecast;

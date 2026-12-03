import { useState } from "react";

function SearchBar({ onSearch, units, onToggleUnits })
{
    const [text, setText] = useState("");

    const handleSubmit = (e) =>
    {
        e.preventDefault();
        const city = text.trim();
        if (city)
        {
            onSearch(city);
            setText("");
        }
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Search a city (e.g. Paris, Tokyo)"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Search</button>
            <button type="button" className="unit-toggle" onClick={onToggleUnits}>
                {units === "metric" ? "°C" : "°F"}
            </button>
        </form>
    );
}

export default SearchBar;

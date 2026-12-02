import { useState, useEffect } from 'react';

function WeatherApp() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchWeather() {
            try {
                setLoading(true);
                setError(null);
                // Note: current_weather=true is required to get current weather data; parameters must be separated by '&'
                const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=3.3139&longitude=101.6869&current_weather=true");
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                const data = await res.json();
                if (data.current_weather) {
                    setWeather({
                        ...data.current_weather,
                        units: data.current_weather_units
                    });
                } else {
                    throw new Error("No current weather data found in response.");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchWeather();
    }, []);

    if (loading) {
        return (
            <div role="status" aria-live="polite">
                <p>Loading weather...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div role="alert" aria-live="assertive">
                <p>Error loading weather: {error}</p>
            </div>
        );
    }

    return (
        <main aria-labelledby="weather-heading">
            <h2 id="weather-heading">Current Weather</h2>
            <p>Temperature: {weather.temperature} {weather.units?.temperature || '°C'}</p>
            <p>Wind Speed: {weather.windspeed} {weather.units?.windspeed || 'km/h'}</p>
        </main>
    );
}

export default WeatherApp;
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WeatherWidget = ({ location }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!location) return;
        let isMounted = true;

        const fetchWeather = async () => {
            setLoading(true);
            try {
                // 1. Get coordinates for location
                const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&format=json`);
                
                if (geoRes.data.results && geoRes.data.results.length > 0) {
                    const { latitude, longitude, name } = geoRes.data.results[0];
                    
                    // 2. Fetch weather using coordinates
                    const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`);
                    
                    if (isMounted) {
                        setWeather({
                            name,
                            current: weatherRes.data.current_weather,
                            daily: weatherRes.data.daily,
                        });
                    }
                }
            } catch (err) {
                console.error("Failed to fetch weather", err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchWeather();
        return () => { isMounted = false; };
    }, [location]);

    const getWeatherEmoji = (code) => {
        if (code === 0) return '☀️'; // Clear
        if (code >= 1 && code <= 3) return '⛅'; // Partly cloudy
        if (code >= 45 && code <= 48) return '🌫️'; // Fog
        if (code >= 51 && code <= 67) return '🌧️'; // Rain
        if (code >= 71 && code <= 77) return '❄️'; // Snow
        if (code >= 95) return '⛈️'; // Thunderstorm
        return '🌤️';
    };

    if (loading) return <div className="card-glass p-4 flex-center"><div className="spinner"></div></div>;
    if (!weather) return <div className="card-glass p-4 text-center text-muted text-sm">Weather data unavailable for {location}</div>;

    const { current, daily } = weather;

    return (
        <div className="card-glass p-5">
            <h3 className="text-lg font-bold mb-3 text-gold flex items-center gap-2">
                {getWeatherEmoji(current.weathercode)} Local Weather
            </h3>
            
            <div className="flex justify-between items-center mb-4 border-b border-navy-3 pb-4">
                <div>
                    <p className="text-3xl font-extrabold">{Math.round(current.temperature)}°C</p>
                    <p className="text-xs text-muted mt-1">{weather.name}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-semibold">Wind: {current.windspeed} km/h</p>
                    <p className="text-sm text-teal capitalize">Current Conditions</p>
                </div>
            </div>

            <div className="space-y-3">
                <p className="text-xs font-semibold text-muted uppercase tracking-wide">3-Day Forecast</p>
                {daily.time.slice(0, 3).map((time, idx) => (
                    <div key={time} className="flex justify-between items-center text-sm">
                        <span className="text-muted w-1/3">
                            {new Date(time).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                        <span className="w-1/3 text-center text-lg">
                            {getWeatherEmoji(daily.weathercode[idx])}
                        </span>
                        <span className="w-1/3 text-right">
                            <span className="font-bold text-white">{Math.round(daily.temperature_2m_max[idx])}°</span>
                            <span className="text-muted ml-2">{Math.round(daily.temperature_2m_min[idx])}°</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeatherWidget;

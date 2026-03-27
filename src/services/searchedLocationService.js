// Service for handling searched location weather
import {
    fetchCurrentWeatherByCity,
    fetchForecast,
    formatWeatherResult,
} from "./weatherApi";

export const getSearchedLocationWeather = async (searchedCity, setResult, setWeeklyForecast, setLoading, setError) => {
    if (!searchedCity) return;

    try {
        setLoading(true);
        setError(false);

        const json = await fetchCurrentWeatherByCity(searchedCity);

        setResult(formatWeatherResult(json));

        // Fetch forecast for searched location
        const forecast = await fetchForecast(json.coord.lat, json.coord.lon);
        setWeeklyForecast(forecast);
    } catch (err) {
        console.error("Error in getSearchedLocationWeather:", err.message);
        
        // Set specific error message
        if (err.message.includes("City not found")) {
            setError("❌ City not found. Please check the spelling and try again.");
        } else if (err.message.includes("API key")) {
            setError("❌ API key error. Please check your .env file.");
        } else {
            setError("❌ Failed to fetch weather data. Please try again.");
        }

        setResult({
            temp: 0,
            tempMin: 0,
            tempMax: 0,
            humidity: 0,
            feelsLike: 0,
            weather: "",
        });
        setWeeklyForecast([]);
    } finally {
        setLoading(false);
    }
};

// Service for handling current location weather
import {
    fetchCurrentWeatherByCoords,
    fetchForecast,
    formatWeatherResult,
} from "./weatherApi";

export const getCurrentLocationWeather = async (setResult, setCity, setWeeklyForecast, setLoading, setError) => {
    if (!navigator.geolocation) {
        setError("Geolocation is not supported by your browser");
        setLoading(false);
        return;
    }

    setLoading(true);
    setError(false);

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;

            try {
                const json = await fetchCurrentWeatherByCoords(latitude, longitude);

                setResult(formatWeatherResult(json));
                setCity(json.name);

                // Fetch forecast for current location
                const forecast = await fetchForecast(latitude, longitude);
                setWeeklyForecast(forecast);
            } catch (err) {
                setError("❌ Failed to fetch weather for current location");
                console.error(err);
            } finally {
                setLoading(false);
            }
        },
        () => {
            setError("❌ Location permission denied. Please allow access.");
            setLoading(false);
        }
    );
};

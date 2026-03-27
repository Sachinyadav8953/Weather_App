// Central API service for all weather-related API calls
const apikey = import.meta.env.VITE_API_KEY;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// Fetch current weather by coordinates
export const fetchCurrentWeatherByCoords = async (lat, lon) => {
    const response = await fetch(
        `${API_URL}?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`
    );

    if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenWeather API Error:", response.status, errorData);
        throw new Error(`Failed to fetch location weather: ${response.status}`);
    }

    return await response.json();
};

// Fetch current weather by city name
export const fetchCurrentWeatherByCity = async (cityName) => {
    try {
        const response = await fetch(
            `${API_URL}?q=${cityName}&appid=${apikey}&units=metric`
        );

        const data = await response.json();

        // OpenWeather returns 404 in the response body with cod: "404"
        if (data.cod === "404" || !response.ok) {
            console.error("City not found or API error:", data);
            throw new Error("City not found");
        }

        return data;
    } catch (error) {
        console.error("Error fetching city weather:", error);
        throw error;
    }
};

// Fetch 5-day forecast (Free tier limit: only 5 days available)
// Note: OpenWeather free tier provides 5-day forecasts, not 7 days
export const fetchForecast = async (lat, lon) => {
    try {
        const response = await fetch(
            `${FORECAST_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${apikey}`
        );

        if (!response.ok) {
            throw new Error(`Forecast API error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.list) {
            return [];
        }

        // Filter one forecast per day (every 8 items = every 24 hours)
        // This returns 5 days max (the free API limit)
        const daily = data.list.filter((_, index) => index % 8 === 0);

        return daily;
    } catch (error) {
        console.error("Error fetching forecast:", error);
        return [];
    }
};

// Format weather result from API response
export const formatWeatherResult = (json) => {
    return {
        temp: json.main.temp,
        tempMin: json.main.temp_min,
        tempMax: json.main.temp_max,
        humidity: json.main.humidity,
        feelsLike: json.main.feels_like,
        weather: json.weather[0].description,
    };
};

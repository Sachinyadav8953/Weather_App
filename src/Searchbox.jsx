import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import "./SearchBox.css";
import Forecast from "./Forecast";
import InfoBox from "./InfoBox";
import Email from "./Email";
import Map from "./Map";
import { useState, useEffect } from "react";
import { getCurrentLocationWeather as fetchCurrentLocation } from "./services/currentLocationService";
import { getSearchedLocationWeather } from "./services/searchedLocationService";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [result, setResult] = useState({
    temp: 0,
    tempMin: 0,
    tempMax: 0,
    humidity: 0,
    feelsLike: 0,
    weather: "",
  });
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [weeklyForecast, setWeeklyForecast] = useState([]);

  useEffect(() => {
    fetchCurrentLocation(setResult, setCity, setWeeklyForecast, setLoading, setError);
  }, []);

  useEffect(() => {
    getSearchedLocationWeather(searchedCity, setResult, setWeeklyForecast, setLoading, setError);
  }, [searchedCity]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchedCity(city);
  };

  return (
    <>
      <div className="SearchBox">
        <h1>Weather App</h1>
        <form onSubmit={handleSubmit}>
          <TextField
            label="City Name"
            variant="outlined"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
          <Button variant="contained" type="submit">
            Search
          </Button>
          <Button
            variant="outlined"
            onClick={() => fetchCurrentLocation(setResult, setCity, setWeeklyForecast, setLoading, setError)}
          >
            📍 Use Current Location
          </Button>
        </form>
        {loading && <CircularProgress />}
        {error && (
          <p style={{ color: "red" }}>
            ❌ City not found. Try another name.
          </p>
        )}
      </div>
      <InfoBox City={searchedCity || city} Result={result} />
      <Forecast WeeklyForecast={weeklyForecast} />
      <div className="map-container">
        <Map City={city} />
      </div>
      <Email City={searchedCity || city} Result={result} />
    </>
  );
}




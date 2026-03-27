import { useState, useEffect } from "react";

export default function({WeeklyForecast}){
  return(
    <>
      {WeeklyForecast && WeeklyForecast.length > 0 && (
        <div className="forecast">
          {WeeklyForecast.map((day, i) => (
            <div key={i} className="forecast-card">
              <p>{new Date(day.dt * 1000).toLocaleDateString()}</p>
              <p>{day.main.temp_min}° / {day.main.temp_max}°</p>
              <p>{day.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
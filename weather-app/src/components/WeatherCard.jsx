import React from 'react'

const WeatherCard = ({ weatherData }) => {
  return (
    <div className="weather-card">
      <h1>{weatherData.name}</h1>

      <h2>{weatherData.main.temp}°C</h2>

      <h3>{weatherData.weather[0].main}</h3>

      <p>
        Humidity: {weatherData.main.humidity}%
      </p>

      <p>
        Wind Speed: {weatherData.wind.speed} km/h
      </p>

      {weatherData.main.temp > 30 && (
        <p>🔥 Very Hot Weather</p>
      )}
    </div>
  )
}

export default WeatherCard
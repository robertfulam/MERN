import React from 'react'
import './Weather.css'

function WeatherCard({ weather, error }) {
  if (error) {
    return <p>{error}</p>;
  }

  if (!weather) return null;

  return (
    <div className='wcard'> 
      <h3>{weather.name}, {weather.sys.country}</h3> 
      <p>{weather.main.temp}°C</p> 
      <p>Humidity: {weather.main.humidity}%</p> 
      <p>Sky conditions: {weather.weather[0].description}</p>
      
      

    </div>
  );
};

export default WeatherCard

import React, { useState } from 'react'
import WeatherForm from './WeatherForm'
import WeatherCard from './WeatherCard'
import weatherService  from './weatherService';

function weatherApp() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const searchWeather = async (city) => {

    try {
      setError(null);
      const data = await weatherService.getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError("City not found or API not found");
    }
  };
  
  return (
    <div className='weather'>
      <h1> Daily Weather </h1>
  
      <WeatherForm searchWeather = {searchWeather} />

      <WeatherCard weather = {weather} error = {error} />
    </div>  
  )
}

export default weatherApp

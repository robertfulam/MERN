import React, { useState } from 'react'


function WeatherForm({ searchWeather }) {
  const [city, setCity] = useState("");

  function handleSubmit(e){
    e.preventDefault();
    // if(!city.trim()) return;
    searchWeather(city);
    // setCity("");
  };

  return (
    <div className='wform'>
      
        <form onSubmit={handleSubmit}>
            <input 
              placeholder='Search the city...'
              type='text'
              value={ city }
              onChange={(e) => setCity(e.target.value)}
            />

            <button type='submit'>Get Weather</button>
        </form>
      
    </div>
  )
}

export default WeatherForm

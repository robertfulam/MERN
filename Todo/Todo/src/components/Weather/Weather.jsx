import React from 'react'
import WeatherForm from './WeatherForm'
import WeatherCard from './WeatherCard'

const weatherApp = () => {
  
  return (
    <div className='weather'>
      <h1> Daily Weather </h1>
      <WeatherForm />
      <WeatherCard />
    </div>  
  )
}

export default weatherApp

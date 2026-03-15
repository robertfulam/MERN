import React from 'react'

const WeatherForm = () => {

  return (
    <div className='wform'>
      
        <form>
            <input 
            placeholder='Search the city...'
            type='text'
            />

            <button type='submit'>Get Weather</button>
        </form>
      
    </div>
  )
}

export default WeatherForm

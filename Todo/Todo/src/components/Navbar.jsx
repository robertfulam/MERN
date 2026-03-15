import React from 'react'
import { Link } from 'react-router-dom'
import Weather from './Weather/Weather'
import TodoWarraper from './Todo/TodoWrapper'
import '../components/Navbar.css'

const Navbar = () => {
  return (
    <div className='nav'>
    <div className='logo'><h1>MERN JOURNEY </h1></div>
    <div className='links'>
    <ul>
        <Link to="/Weather">Weather</Link>
        <Link to="/TodoWarraper">Tasks</Link>
    </ul>
    </div>
    </div>
  )
}

export default Navbar

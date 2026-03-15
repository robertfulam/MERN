
import './App.css'
import TodoWrapper from './components/Todo/TodoWrapper'
import Navbar from './components/Navbar'
import Weather from './components/Weather/Weather'
import TodoWarraper from './components/Todo/TodoWrapper'
import { Route, Routes} from 'react-router-dom'



function App() {

  return (
    <div className='maincontainer'>
      <Navbar />

      <Routes>
        <Route path="Weather" element={<Weather />} />
        <Route path="TodoWarraper" element={<TodoWrapper />} />
      </Routes>

    </div>
  )
}

export default App

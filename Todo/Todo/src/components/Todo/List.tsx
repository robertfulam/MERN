import React from 'react'
import './Todo.css'

const List = ({ tasks, delTask }) => {
  return (
    <div className='list'>
    <h3>List of Tasks</h3>
    <ul className='ul'>{tasks.map((list, id) => (
      
        <li key={ list.id }> { list.typing } <button onClick={() => delTask(list.id)}>Remove</button> </li>
      )
    )}
    </ul>
    </div>   
  )
}

export default List

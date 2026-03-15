import React, { useState } from 'react'
import Form from './Form'
import List from './List'
import './Todo.css'

const TodoWrapper = () => {
    const [tasks, setTasks ] = useState([]);

    function onAdd( typing ) {
        const newTask = {
            typing,
            id: Date.now() 
        }
        setTasks([...tasks, newTask]);
    }

    function delTask(id){
        setTasks(tasks.filter((task) => task.id !== id));
    }



  return (
    <div className='container'>
    <h1>Todo App</h1>
    <Form onAdd = { onAdd }/>
    
    <List tasks = { tasks }
    delTask = {delTask}
    />
    </div>
    
  )
}

export default TodoWrapper

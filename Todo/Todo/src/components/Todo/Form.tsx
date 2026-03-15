import { useState } from 'react'
import './Todo.css'

const Form = ( { onAdd } ) => {
    const [typing, setTyping ] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(!typing.trim()) return;
        onAdd(typing);
        setTyping("");
        
    }
    
  return (
    <div className='form'>
    <form onSubmit={ handleSubmit }>
        <input 
        type='text'
        placeholder='Add task...'
        value={ typing }
        onChange={e => setTyping(e.target.value)}
        />
        <button type='submit'>Add</button>
    </form>
    </div>
  )
}

export default Form

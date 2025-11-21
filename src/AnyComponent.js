import React, { useState } from 'react';



export const AnyComponent = () => {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState([]); 

  
  const addTask = () => {
    if (inputValue.trim() === "") {
      alert("El campo no puede estar vacío");
      return;
    }
    setTasks([...tasks, inputValue]);
    setInputValue('');
  };


  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div>
      <input
        type="text"
        onChange={e => setInputValue(e.target.value)}
        value={inputValue}
        placeholder="Añade tarea"
      />
      <button onClick={addTask}>Añadir</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task} 
            <button 
              onClick={() => deleteTask(index)} 
              style={{ marginLeft: '10px' }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
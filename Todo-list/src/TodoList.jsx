import React, {useState, useEffect} from 'react'

function TodoList() {
  const [todos, setTodos] = useState( () => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
})
  const [newTask, setNewTask] = useState('');
  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  function handleInputChange(event){
    setNewTask(() => event.target.value)
  }

  function addTask(){
    if(newTask.trim() !== '')
    setTodos(t => [...t, newTask]);
    setNewTask('');
  }

  function handleDeleteTask(index){
      const updatedTodos = todos.filter((_, i) => i !== index );
      setTodos(updatedTodos);
     
  }
  function moveTaskUp(index){
   
    if(index > 0){
      const updatedTodos = [...todos];
      [updatedTodos[index], updatedTodos[index-1]] = [updatedTodos[index-1], updatedTodos[index]];
      setTodos(updatedTodos);
    }
  }
  function moveTaskDown(index){
   if(index < todos.length - 1){
    const updatedTodos = [...todos];
    [updatedTodos[index], updatedTodos[index +1]] = [updatedTodos[index+1], updatedTodos[index]];
    setTodos(updatedTodos); 
   }


  }

  return (
    <div className="todo-list">
    <h1>Todo list</h1>
    <input type="text" 
         placeholder="Add a todo" 
         value={newTask} 
         onChange={handleInputChange}/>
         <button className="add-button" onClick={addTask}>Add</button>
    <ol>
      {todos.map((todo, index)=> 
                   <li key={index}>
                    <span className="todo-text">{todo}</span>
                    <button className="delete-button"
                    onClick={() => handleDeleteTask(index)}>
                      Delete
                    </button>

                     <button className="moveUp-button"
                    onClick={() => moveTaskUp(index)}>
                      👆
                    </button>

                     <button className="moveDown-button"
                    onClick={() => moveTaskDown(index)}>
                      👇
                    </button>

                    
                   </li> )}
    </ol>
    </div>
  )
}

export default TodoList
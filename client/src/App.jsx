
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API = 'https://starlit-universe-todo.onrender.com/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [description, setDescription] = useState('')

  const getTodos = async () => {
    try {
      const res = await axios.get(API)
      setTodos(res.data)
    } catch (err) {
      console.log(err)
      alert('Could not load todos')
    }
  }

  useEffect(() => {
    getTodos()
  }, [])

  const addTodo = async () => {
    if (!description.trim()) return

    try {
      await axios.post(API, { description })
      setDescription('')
      getTodos()
    } catch (err) {
      console.log(err)
      alert('Could not add todo')
    }
  }

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API}/${id}`)
      getTodos()
    } catch (err) {
      console.log(err)
      alert('Could not delete todo')
    }
  }

  const editTodo = async (id, oldDescription) => {
    const updated = prompt('Edit task:', oldDescription)

    if (!updated || !updated.trim()) return

    try {
      await axios.put(`${API}/${id}`, {
        description: updated.trim()
      })
      getTodos()
    } catch (err) {
      console.log(err)
      alert('Could not update todo')
    }
  }

  return (
    <div className="container">
      <h1>My Todo App</h1>
      <p>Organize your daily tasks</p>

      <div className="input-area">
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Enter your task..."
        />
        <button onClick={addTodo}>Add Task</button>
      </div>

      <div className="stats">
        <span>Total: {todos.length}</span>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.todo_id}>
            <span>{todo.description}</span>
            <div>
              <button onClick={() => editTodo(todo.todo_id, todo.description)}>
                Edit
              </button>
              <button onClick={() => deleteTodo(todo.todo_id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p>No tasks yet. Add your first task!</p>}
    </div>
  )
}

export default App

import { useState } from 'react'
import './App.css'

function App() {

  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [editId, setEditId] = useState(null)

  // Add or update task
  function saveTask() {

    if (input.trim() === '') {
      return
    }

    if (editId !== null) {

      setTasks(tasks.map(task =>
        task.id === editId
          ? { ...task, title: input }
          : task
      ))

      setEditId(null)

    } else {

      const newTask = {
        id: Date.now(),
        title: input,
        completed: false
      }

      setTasks([...tasks, newTask])
    }

    setInput('')
  }

  // Edit task
  function editTask(task) {
    setInput(task.title)
    setEditId(task.id)
  }

  // Update task status
  function toggleStatus(id) {

    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  return (
    <div className="container">

      <h1>Task Tracker</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter task title"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={saveTask}>
          {editId !== null ? 'Update Task' : 'Add Task'}
        </button>

      </div>

      <div className="task-list">

        {tasks.map(task => (

          <div className="task" key={task.id}>

            <span className={task.completed ? 'completed' : ''}>
              {task.title}
            </span>

            <span>
              {task.completed ? 'Completed' : 'Pending'}
            </span>

            <button onClick={() => editTask(task)}>
              Edit
            </button>

            <button onClick={() => toggleStatus(task.id)}>
              {task.completed ? 'Mark Pending' : 'Complete'}
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}

export default App
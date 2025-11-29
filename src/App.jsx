import { useState } from 'react'
import './styles/estilos_globales.css'
import { TextInput } from './components/atoms/TextInput'
import { AddButton } from './components/atoms/AddButton'
import { TaskList } from './components/organisms/TaskList'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTaskText, setNewTaskText] = useState('')

  // Escribir una tarea
  const handleInputChange = (event) => {
    setNewTaskText(event.target.value)
  }

  // Guardar una tarea (solo al hacer click en ADD)
  const handleAddTask = () => {
    const text = newTaskText.trim()
    if (!text) return

    const newTask = {
      id: Date.now(),      // identificador simple
      text,
      completed: false
    }

    // Orden cronológico inverso: la nueva arriba
    setTasks((prevTasks) => [newTask, ...prevTasks])
    setNewTaskText('')
  }

  // Tachar una tarea (toggle completed)
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Eliminar una tarea
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  return (
    <div className="container">
      <h1 className="title">LISTA DE TAREAS DE EZEQUIEL</h1>

      <div className="task-input">
        <TextInput
          value={newTaskText}
          onChange={handleInputChange}
        />
        <AddButton onClick={handleAddTask} />
      </div>

      <TaskList
        tasks={tasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  )
}

export default App

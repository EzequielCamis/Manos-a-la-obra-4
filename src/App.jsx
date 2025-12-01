import { useState } from 'react'
import './styles/estilos_globales.scss'
import { TextInput } from './components/atoms/TextInput'
import { AddButton } from './components/atoms/AddButton'
import { TaskList } from './components/organisms/TaskList'
import { ThemeToggleButton } from './components/atoms/ThemeToggleButton'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTaskText, setNewTaskText] = useState('')
  const [theme, setTheme] = useState('dark') // tema por defecto: DARK

  // Cambiar entre tema claro y oscuro
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Escribir una tarea
  const handleInputChange = (event) => {
    setNewTaskText(event.target.value)
  }

  // Guardar una tarea (solo al hacer click en ADD)
  const handleAddTask = () => {
    const text = newTaskText.trim()
    if (!text) return

    const newTask = {
      id: Date.now(), // identificador simple
      text,
      completed: false,
    }

    // Orden cronológico inverso: la nueva arriba
    setTasks((prevTasks) => [newTask, ...prevTasks])
    setNewTaskText('')
  }

  // Tachar una tarea (toggle completed)
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  // Eliminar una tarea
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  return (
    <div className={`app app--${theme}`}>
      <header className="app-header">
  <div className="header-row">
    <h1 className="title">LISTA DE TAREAS DE EZEQUIEL</h1>
    <ThemeToggleButton theme={theme} onClick={toggleTheme} />
  </div>
  <div className="divider" />
</header>


      <main className="app-main">
        <div className="task-input task-input--sticky">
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
      </main>
    </div>
  )
}

export default App

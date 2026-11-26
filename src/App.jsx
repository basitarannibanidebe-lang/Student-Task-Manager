import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

const initialTasks = [
  { id: 1, title: 'Read chapter 4', completed: false },
  { id: 2, title: 'Submit biology worksheet', completed: false },
  { id: 3, title: 'Study for history quiz', completed: true },
  { id: 4, title: 'Complete math exercises', completed: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const incompleteCount = tasks.filter((task) => !task.completed).length

  function addTask(title) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), title, completed: false },
    ])
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Student Task Manager</h1>
        <p>{incompleteCount} incomplete {incompleteCount === 1 ? 'task' : 'tasks'}</p>
      </header>
      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
    </main>
  )
}

export default App

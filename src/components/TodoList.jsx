import React, { useState } from 'react'
import TodoItem from './TodoItem'

function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Estudar React', done: false },
    { id: 2, text: 'Fazer exercícios', done: true }
  ])
  const [input, setInput] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTasks(prev => [...prev, { id: Date.now(), text, done: false }])
    setInput('')
  }

  function handleToggle(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="todo">
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <div className="stats">
        <p>Total: {tasks.length} — Concluídas: {tasks.filter(t => t.done).length}</p>
      </div>

      {tasks.length === 0 ? (
        <p>Nenhuma tarefa por enquanto.</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <TodoItem key={task.id} task={task} onToggle={() => handleToggle(task.id)} onDelete={() => handleDelete(task.id)} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default TodoList

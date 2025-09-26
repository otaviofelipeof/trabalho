import React from 'react'

function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${task.done ? 'done' : ''}`}>
      <input type="checkbox" checked={task.done} onChange={onToggle} />
      <span>{task.text}</span>
      <button onClick={onDelete}>Excluir</button>
    </li>
  )
}

export default TodoItem

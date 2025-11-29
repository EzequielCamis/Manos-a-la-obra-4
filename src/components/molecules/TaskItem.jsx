import './TaskItem.css'
import { TaskCheckbox } from '../atoms/TaskCheckbox'
import { DeleteButton } from '../atoms/DeleteButton'

export function TaskItem({ id, label, completed, onToggle, onDelete }) {
  const itemClassName = completed ? 'task-item completed' : 'task-item'

  return (
    <li className={itemClassName}>
      <TaskCheckbox
        checked={completed}
        onChange={() => onToggle(id)}
      />
      <span className="task-text">{label}</span>
      <DeleteButton onClick={() => onDelete(id)} />
    </li>
  )
}

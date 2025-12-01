import './TaskItem.css'
import { TaskCheckbox } from '../atoms/TaskCheckbox'
import { DeleteButton } from '../atoms/DeleteButton'
import { CopyButton } from '../atoms/CopyButton'
import { ShareButton } from '../atoms/ShareButton'

export function TaskItem({ id, label, completed, onToggle, onDelete }) {
  const itemClassName = completed ? 'task-item completed' : 'task-item'

  return (
    <li className={itemClassName}>
      <TaskCheckbox
        checked={completed}
        onChange={() => onToggle(id)}
      />

      <span className="task-text">{label}</span>

      <CopyButton onClick={() => console.log('copiar', id)} />
      <ShareButton onClick={() => console.log('compartir', id)} />
      <DeleteButton onClick={() => onDelete(id)} />
    </li>
  )
}

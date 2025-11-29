import './DeleteButton.css'

export function DeleteButton({ onClick }) {
  return (
    <button className="delete-btn" onClick={onClick}>
      🗑️
    </button>
  )
}

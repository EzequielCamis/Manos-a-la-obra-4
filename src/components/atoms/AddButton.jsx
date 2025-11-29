import './AddButton.css'

export function AddButton({ onClick }) {
  return (
    <button className="add-btn" onClick={onClick}>
      ADD
    </button>
  )
}

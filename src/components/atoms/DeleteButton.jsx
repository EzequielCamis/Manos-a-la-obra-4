import './icon-btn.css'

export function DeleteButton({ onClick }) {
  return (
    <button className="icon-btn" onClick={onClick}>
      🗑️
    </button>
  )
}

import './icon-btn.css'

export function ShareButton({ onClick }) {
  return (
    <button className="icon-btn" onClick={onClick}>
      🔗
    </button>
  )
}

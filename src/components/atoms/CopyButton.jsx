import './icon-btn.css'

export function CopyButton({ onClick }) {
  return (
    <button className="icon-btn" onClick={onClick}>
      📋
    </button>
  )
}

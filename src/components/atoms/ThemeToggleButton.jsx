// src/components/atoms/ThemeToggleButton.jsx
import './icon-btn.css'

export function ThemeToggleButton({ theme, onClick }) {
  const icon = theme === 'dark' ? '🌞' : '🌙' // sol en dark, luna en light

  return (
    <button className="icon-btn" onClick={onClick}>
      {icon}
    </button>
  )
}

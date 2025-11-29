import './TextInput.css'

export function TextInput({ value, onChange }) {
  return (
    <input
      type="text"
      className="input-box"
      placeholder="Escribe una tarea..."
      value={value}
      onChange={onChange}
    />
  )
}

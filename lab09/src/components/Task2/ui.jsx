export function Button({
  label,
  variant = "primary"
}) {
  return (
    <button className={`ui-button ${variant}`}>
      {label}
    </button>
  );
}

export function Badge({ text, color }) {
  return (
    <span
      className="ui-badge"
      style={{ backgroundColor: color }}
    >
      {text}
    </span>
  );
}

export function Card({ title, children }) {
  return (
    <div className="ui-card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function Alert({ type, children }) {
  return (
    <div className={`ui-alert ${type}`}>
      {children}
    </div>
  );
}

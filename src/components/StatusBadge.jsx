export function StatusBadge({ text = 'status', tone = 'neutral' }) {
  return <span className={`status-badge status-${tone}`}>{text}</span>
}

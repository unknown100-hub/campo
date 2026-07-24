export default function StatusBadge({ status }) {
  const normalized = status?.toLowerCase?.() ?? 'pending'

  return <span className={`status-badge ${normalized}`}>{normalized}</span>
}

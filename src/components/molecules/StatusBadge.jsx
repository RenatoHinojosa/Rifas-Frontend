function StatusBadge({ status }) {
  return <span className={`status-badge status-badge--${status.toLowerCase()}`}><span />{status}</span>
}

export default StatusBadge

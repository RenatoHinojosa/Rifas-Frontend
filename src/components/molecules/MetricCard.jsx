import Icon from '../atoms/Icon.jsx'

function MetricCard({ label, value, note, icon, tone = 'teal' }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <div className="metric-card__top">
        <span>{label}</span>
        <span className="metric-icon"><Icon name={icon} size={19} /></span>
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  )
}

export default MetricCard

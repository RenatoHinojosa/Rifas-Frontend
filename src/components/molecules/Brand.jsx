import Icon from '../atoms/Icon.jsx'

function Brand({ compact = false }) {
  return (
    <span className={`brand${compact ? ' brand--compact' : ''}`}>
      <span className="brand__mark" aria-hidden="true"><Icon name="ticket" size={20} /></span>
      <span>Rifa<span className="brand__accent">sur</span></span>
    </span>
  )
}

export default Brand

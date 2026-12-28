import { Link } from 'react-router-dom'
import Icon from '../atoms/Icon.jsx'

function PrizeSection() {
  return (
    <section className="prize-section page-section" id="premios">
      <div className="section-heading">
        <div><p className="section-kicker">Lo que viene</p><h2>Una sorpresa te espera</h2></div>
        <p>Estamos preparando una nueva rifa. Los premios oficiales aparecerán aquí antes de abrir las participaciones.</p>
      </div>
      <div className="prize-preview">
        <div className="prize-preview__art"><span className="prize-preview__circle"><Icon name="spark" size={38} /></span><span className="prize-preview__ribbon">Muy pronto</span></div>
        <div className="prize-preview__copy"><span className="status-pill status-pill--soon">Premio principal</span><h3>El próximo gran premio</h3><p>Estamos preparando todos los detalles. Vuelve pronto para conocer el premio y la fecha del sorteo.</p><Link to="/participar" className="text-link">Mientras tanto, conoce cómo participar <Icon name="arrow" size={16} /></Link></div>
        <div className="prize-preview__seal"><Icon name="gift" size={25} /><span>Premios<br />por anunciar</span></div>
      </div>
    </section>
  )
}

export default PrizeSection

import { Link } from 'react-router-dom'
import Icon from '../atoms/Icon.jsx'
import DemoNotice from '../molecules/DemoNotice.jsx'

function PublicHero() {
  return (
    <section className="public-hero" id="inicio">
      <div className="public-hero__copy">
        <DemoNotice dark />
        <p className="hero-kicker">Una rifa, muchas posibilidades</p>
        <h1>Tu próximo<br /><span>gran momento</span><br />empieza aquí.</h1>
        <p className="public-hero__description">Elige tus números con calma. Te acompañamos en cada paso para participar.</p>
        <div className="public-hero__actions">
          <Link className="button button--coral" to="/participar">Ver números <Icon name="arrow" size={17} /></Link>
          <span className="hero-note"><Icon name="check" size={16} /> Sin crear una cuenta</span>
        </div>
        <div className="hero-facts">
          <div><strong>$1.000</strong><span>por número · CLP</span></div>
          <div><strong>Hasta 5</strong><span>números por solicitud</span></div>
          <div><strong>Fecha por definir</strong><span>del próximo sorteo</span></div>
        </div>
      </div>
      <div className="hero-art" aria-label="Ilustración decorativa de un boleto de rifa">
        <div className="hero-art__orbit hero-art__orbit--one" />
        <div className="hero-art__orbit hero-art__orbit--two" />
        <div className="hero-ticket">
          <div className="hero-ticket__top"><span>RIFASUR</span><Icon name="spark" size={20} /></div>
          <div className="hero-ticket__illustration">
            <span className="sun-disc" />
            <span className="hill hill--back" />
            <span className="hill hill--front" />
            <span className="ticket-star ticket-star--one">✳</span>
            <span className="ticket-star ticket-star--two">✦</span>
          </div>
          <div className="hero-ticket__bottom">
            <div><span>Premio principal</span><strong>Una sorpresa<br />por descubrir</strong></div>
            <span className="ticket-stub"># 001</span>
          </div>
        </div>
        <div className="floating-note"><span className="floating-note__icon"><Icon name="gift" size={19} /></span><span><strong>Tu oportunidad</strong><small>está a un número</small></span></div>
        <span className="hero-art__caption">Premio ilustrativo · contenido por definir</span>
      </div>
    </section>
  )
}

export default PublicHero

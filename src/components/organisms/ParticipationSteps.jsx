import Icon from '../atoms/Icon.jsx'

function ParticipationSteps() {
  return (
    <section className="steps-section" id="como-participar">
      <div className="steps-section__intro"><p className="section-kicker">Así de sencillo</p><h2>Participar toma<br />solo unos minutos.</h2><p>No necesitas registrarte. Solo elige tus números y déjanos tus datos de contacto.</p></div>
      <div className="steps-list">
        <article><span className="step-number">01</span><div><h3>Elige tus números</h3><p>Consulta la disponibilidad y arma tu selección de hasta cinco números.</p></div><Icon name="ticket" size={22} /></article>
        <article><span className="step-number">02</span><div><h3>Confirma tus datos</h3><p>Comparte tu nombre y teléfono para dejar lista tu solicitud.</p></div><Icon name="users" size={22} /></article>
        <article><span className="step-number">03</span><div><h3>Coordina tu pago</h3><p>Te enviaremos las instrucciones para transferir y confirmar por WhatsApp.</p></div><Icon name="check" size={22} /></article>
      </div>
    </section>
  )
}

export default ParticipationSteps

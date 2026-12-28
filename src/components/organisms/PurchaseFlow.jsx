import { useState } from 'react'
import Icon from '../atoms/Icon.jsx'
import { demoUnavailableNumbers } from '../../data/demo.js'
import { canonicalizeNumber, formatMoney } from '../../utils/raffle.js'

function PurchaseFlow() {
  const [numberInput, setNumberInput] = useState('')
  const [selectedNumbers, setSelectedNumbers] = useState([])
  const [availabilityMessage, setAvailabilityMessage] = useState('')
  const [step, setStep] = useState('numbers')
  const [contact, setContact] = useState({ name: '', phone: '', email: '' })
  const [formMessage, setFormMessage] = useState('')
  const [requestId, setRequestId] = useState('')

  const addNumber = (event) => {
    event.preventDefault()
    const canonical = canonicalizeNumber(numberInput.trim())
    if (!canonical) {
      setAvailabilityMessage('Escribe un número entero positivo, usando solo dígitos.')
      return
    }
    if (selectedNumbers.includes(canonical)) {
      setAvailabilityMessage(`El ${canonical} ya está en tu selección.`)
      return
    }
    if (selectedNumbers.length >= 5) {
      setAvailabilityMessage('Puedes elegir hasta 5 números por solicitud.')
      return
    }
    if (demoUnavailableNumbers.has(canonical)) {
      setAvailabilityMessage(`El ${canonical} no está disponible en esta demostración.`)
      return
    }
    setSelectedNumbers((current) => [...current, canonical])
    setNumberInput('')
    setAvailabilityMessage(`El ${canonical} está disponible y se agregó a tu selección.`)
  }

  const total = selectedNumbers.length * 1000

  const submitRequest = (event) => {
    event.preventDefault()
    if (contact.name.trim().length < 3) {
      setFormMessage('Escribe tu nombre completo (al menos 3 caracteres).')
      return
    }
    if (contact.phone.replace(/\D/g, '').length < 8) {
      setFormMessage('Revisa el teléfono para que podamos contactarte.')
      return
    }
    setRequestId(`DEMO-${Math.floor(1000 + Math.random() * 9000)}`)
    setStep('confirmation')
    setFormMessage('')
  }

  const reset = () => {
    setStep('numbers')
    setSelectedNumbers([])
    setContact({ name: '', phone: '', email: '' })
    setRequestId('')
  }

  return (
    <main className="purchase-page page-section">
      <section className="entry-section">
        <div className="entry-heading">
          <div><p className="section-kicker">Tu participación</p><h1>{step === 'confirmation' ? 'Así se vería tu solicitud' : 'Elige tus números'}</h1></div>
          <span className="entry-price"><strong>$1.000</strong><small>por número</small></span>
        </div>
        <div className="demo-inline"><span className="demo-notice__dot" /> Demostración visual: no se reservan números ni se procesan pagos.</div>
        {step === 'numbers' && (
          <div className="entry-grid">
            <div className="number-picker">
              <label htmlFor="raffle-number">Escribe el número que quieres consultar</label>
              <form className="number-form" onSubmit={addNumber}>
                <span className="number-form__icon"><Icon name="ticket" size={20} /></span>
                <input id="raffle-number" type="text" inputMode="numeric" autoComplete="off" placeholder="Por ejemplo, 25" value={numberInput} onChange={(event) => setNumberInput(event.target.value)} aria-describedby="availability-message" />
                <button className="button button--ink" type="submit">Consultar <Icon name="arrow" size={16} /></button>
              </form>
              <p className="field-hint">Usa solo dígitos. Los ceros iniciales se quitarán automáticamente.</p>
              <p className={`availability-message${availabilityMessage.includes('disponible') ? ' availability-message--success' : ''}`} id="availability-message" aria-live="polite">{availabilityMessage || 'Los números disponibles se agregan a tu selección.'}</p>
              <div className="selection-panel">
                <div className="selection-panel__heading"><strong>Tu selección</strong><span>{selectedNumbers.length} de 5</span></div>
                {selectedNumbers.length
                  ? <div className="selected-list">{selectedNumbers.map((number) => <span className="selected-chip" key={number}>N.º {number}<button type="button" aria-label={`Quitar número ${number}`} onClick={() => setSelectedNumbers((current) => current.filter((item) => item !== number))}><Icon name="close" size={14} /></button></span>)}</div>
                  : <p className="empty-selection">Los números que elijas aparecerán aquí.</p>}
                <div className="selection-total"><span>Total estimado</span><strong>{formatMoney(total)} <small>CLP</small></strong></div>
                <button type="button" className="button button--coral button--wide" onClick={() => { setStep('details'); setAvailabilityMessage('') }} disabled={!selectedNumbers.length}>Continuar con mis datos <Icon name="arrow" size={16} /></button>
              </div>
            </div>
            <aside className="entry-aside">
              <div className="aside-icon"><Icon name="spark" size={22} /></div>
              <h2>Elige con confianza</h2>
              <ul><li><Icon name="check" size={16} /> Consulta un número a la vez</li><li><Icon name="check" size={16} /> Puedes elegir hasta cinco</li><li><Icon name="check" size={16} /> No se reserva hasta confirmar</li></ul>
              <p>Una persona del equipo verificará el pago manualmente. No compartas comprobantes en este formulario.</p>
            </aside>
          </div>
        )}
        {step === 'details' && (
          <form className="details-form" onSubmit={submitRequest}>
            <button type="button" className="back-link" onClick={() => setStep('numbers')}>← Volver a mis números</button>
            <div className="details-form__layout">
              <div className="contact-fields">
                <h2>¿Cómo te contactamos?</h2>
                <label htmlFor="contact-name">Nombre completo <span>*</span></label>
                <input id="contact-name" autoComplete="name" value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} placeholder="Tu nombre y apellido" required />
                <label htmlFor="contact-phone">Teléfono <span>*</span></label>
                <input id="contact-phone" type="tel" autoComplete="tel" value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} placeholder="+56 9 1234 5678" required />
                <label htmlFor="contact-email">Correo electrónico <span className="optional">(opcional)</span></label>
                <input id="contact-email" type="email" autoComplete="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="nombre@correo.cl" />
                {formMessage && <p className="form-error" role="alert">{formMessage}</p>}
                <p className="privacy-note">Usaremos estos datos solo para gestionar tu solicitud. No pedimos tu RUT.</p>
              </div>
              <aside className="order-summary">
                <span className="section-kicker">Resumen</span><h2>Tus números</h2>
                <div className="summary-numbers">{selectedNumbers.map((number) => <span key={number}>N.º {number}</span>)}</div>
                <div className="summary-line"><span>{selectedNumbers.length} × $1.000</span><strong>{formatMoney(total)}</strong></div>
                <div className="summary-line summary-line--total"><span>Total a transferir</span><strong>{formatMoney(total)} <small>CLP</small></strong></div>
                <button type="submit" className="button button--coral button--wide">Continuar <Icon name="arrow" size={16} /></button>
                <small className="summary-disclaimer">La transferencia y reserva no se procesan en esta demostración.</small>
              </aside>
            </div>
          </form>
        )}
        {step === 'confirmation' && (
          <div className="confirmation-card">
            <div className="confirmation-card__icon"><Icon name="check" size={28} /></div>
            <div className="confirmation-card__content">
              <span className="status-pill status-pill--soon">Simulación completada</span>
              <h2>Gracias, {contact.name.trim().split(/\s+/)[0]}.</h2>
              <p>Esta vista muestra el paso de confirmación. La solicitud <strong>{requestId}</strong> es ficticia: todavía no hay conexión para reservar tus números ni coordinar un pago.</p>
              <div className="confirmation-details"><span>Números: <strong>{selectedNumbers.join(', ')}</strong></span><span>Total de ejemplo: <strong>{formatMoney(total)} CLP</strong></span></div>
              <p className="confirmation-next">Cuando se conecte el backend, aquí aparecerán los datos de transferencia y el enlace para continuar por WhatsApp.</p>
              <button className="button button--ink" type="button" onClick={reset}>Hacer otra simulación</button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default PurchaseFlow

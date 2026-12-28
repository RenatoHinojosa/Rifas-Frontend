import { Link } from 'react-router-dom'
import Icon from '../atoms/Icon.jsx'
import Brand from '../molecules/Brand.jsx'

function PublicHeader() {
  return (
    <header className="public-header">
      <Link className="brand-link" to="/" aria-label="Rifasur, inicio"><Brand /></Link>
      <nav className="public-nav" aria-label="Navegación principal">
        <Link to="/#premios">La rifa</Link>
        <Link to="/#como-participar">Cómo participar</Link>
      </nav>
      <div className="public-header__actions">
        <Link className="admin-entry" to="/admin">Acceso administrador</Link>
        <Link className="button button--small button--ink" to="/participar">Elegir números <Icon name="arrow" size={16} /></Link>
      </div>
    </header>
  )
}

export default PublicHeader

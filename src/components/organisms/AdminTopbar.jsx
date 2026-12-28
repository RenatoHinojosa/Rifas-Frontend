import { Link, useLocation } from 'react-router-dom'
import Icon from '../atoms/Icon.jsx'
import DemoNotice from '../molecules/DemoNotice.jsx'

const routeTitles = {
  '/admin': 'Resumen',
  '/admin/solicitudes': 'Solicitudes',
  '/admin/premios': 'Premios',
  '/admin/sorteo': 'Sorteo',
  '/admin/configuracion': 'Configuración',
  '/admin/historial': 'Historial',
  '/admin/auditoria': 'Auditoría',
  '/admin/usuarios': 'Usuarios',
}

function AdminTopbar({ onNotify }) {
  const { pathname } = useLocation()
  const pageTitle = routeTitles[pathname] || 'Resumen'

  return (
    <header className="admin-topbar">
      <div className="breadcrumb"><Link to="/admin">Rifa demostrativa</Link><span>/</span><strong>{pageTitle}</strong></div>
      <div className="admin-topbar__actions">
        <DemoNotice />
        <Link className="admin-public-exit" to="/">Sitio público</Link>
        <button className="icon-button" type="button" aria-label="Notificaciones" onClick={() => onNotify('No hay notificaciones reales.')}><Icon name="bell" /></button>
        <span className="topbar-avatar">AD</span>
      </div>
    </header>
  )
}

export default AdminTopbar

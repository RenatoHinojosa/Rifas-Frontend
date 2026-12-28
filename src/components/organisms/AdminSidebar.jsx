import { NavLink } from 'react-router-dom'
import Icon from '../atoms/Icon.jsx'
import Brand from '../molecules/Brand.jsx'

const navigation = [
  { label: 'Resumen', path: '/admin', icon: 'grid', group: 'Gestión', end: true },
  { label: 'Solicitudes', path: '/admin/solicitudes', icon: 'ticket' },
  { label: 'Premios', path: '/admin/premios', icon: 'gift' },
  { label: 'Sorteo', path: '/admin/sorteo', icon: 'shuffle', group: 'Rifa' },
  { label: 'Configuración', path: '/admin/configuracion', icon: 'settings' },
  { label: 'Historial', path: '/admin/historial', icon: 'clock', group: 'Sistema' },
  { label: 'Auditoría', path: '/admin/auditoria', icon: 'search' },
  { label: 'Usuarios', path: '/admin/usuarios', icon: 'users' },
]

function AdminSidebar({ pendingCount }) {
  return (
    <aside className="admin-sidebar">
      <NavLink className="admin-brand" to="/admin" aria-label="Rifasur, resumen"><Brand compact /></NavLink>
      <div className="workspace-switch"><span className="workspace-avatar">R</span><span><strong>Rifa demostrativa</strong><small>Panel de administración</small></span><Icon name="chevron" size={15} /></div>
      <nav className="admin-nav" aria-label="Secciones administrativas">
        {navigation.map((item) => (
          <div key={item.label}>
            {item.group && <p className="nav-group">{item.group}</p>}
            <NavLink to={item.path} end={item.end} className={({ isActive }) => `admin-nav__item${isActive ? ' is-active' : ''}`}>
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.label === 'Solicitudes' && <span className="nav-count">{pendingCount}</span>}
            </NavLink>
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="admin-profile"><span className="profile-avatar">AD</span><span><strong>Admin demo</strong><small>Administrador principal</small></span><button aria-label="Opciones de perfil" type="button">···</button></div>
        <NavLink className="public-link" to="/">← Volver al sitio público</NavLink>
      </div>
    </aside>
  )
}

export default AdminSidebar

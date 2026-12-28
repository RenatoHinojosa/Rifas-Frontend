import { useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'
import StatusBadge from '../components/molecules/StatusBadge.jsx'

function AdminUsersPage() {
  const { notify } = useOutletContext()

  return (
    <>
      <AdminPageHeading
        title="Equipo administrador"
        subtitle="Gestiona accesos individuales al panel."
        action={<button className="button button--ink" type="button" onClick={() => notify('La gestión de usuarios se habilitará con la autenticación administrativa.')}><Icon name="plus" size={16} /> Invitar administrador</button>}
      />
      <section className="admin-panel users-panel">
        <div className="panel-heading"><div><h2>Acceso al panel</h2><p>Las cuentas reales requieren autenticación y permisos en el servidor.</p></div></div>
        <div className="user-row"><span className="profile-avatar">AD</span><span><strong>Admin demo</strong><small>admin@rifasur.cl · cuenta ficticia</small></span><span className="user-role">Administrador principal</span><StatusBadge status="Aprobado" /></div>
        <div className="user-info"><Icon name="spark" size={18} /><p>La autenticación, los roles y la gestión de cuentas aún no están conectados.</p></div>
      </section>
    </>
  )
}

export default AdminUsersPage

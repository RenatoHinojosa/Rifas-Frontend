import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'

function AdminAuditPage() {
  return (
    <>
      <AdminPageHeading title="Registro de actividad" subtitle="Las acciones administrativas quedarían registradas aquí." />
      <section className="admin-panel audit-panel">
        <div className="empty-icon"><Icon name="search" size={24} /></div>
        <h2>Actividad administrativa</h2>
        <p>En una versión conectada, aquí aparecerían las acciones realizadas, quién las hizo y cuándo.</p>
        <div className="audit-sample"><span className="audit-sample__icon"><Icon name="check" size={16} /></span><div><strong>Ejemplo de registro</strong><p>Aprobación de solicitud · usuario administrador · fecha y hora</p></div><span className="status-pill status-pill--neutral">No persistido</span></div>
      </section>
    </>
  )
}

export default AdminAuditPage

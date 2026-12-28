import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'

function AdminHistoryPage() {
  return (
    <>
      <AdminPageHeading title="Historial de rifas" subtitle="Consulta eventos anteriores y su estado." />
      <section className="admin-panel history-panel">
        <div className="history-empty"><span className="empty-icon"><Icon name="clock" size={24} /></span><h2>El historial aparecerá aquí</h2><p>Cuando existan rifas finalizadas o canceladas, podrás consultar sus resultados y registros.</p></div>
        <div className="history-row"><div><strong>Rifa demostrativa</strong><span>Vista previa · sin resultados guardados</span></div><span className="status-badge status-badge--pendiente"><span />En preparación</span><small>—</small></div>
      </section>
    </>
  )
}

export default AdminHistoryPage

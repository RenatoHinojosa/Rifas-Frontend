import { useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'

function AdminDrawPage() {
  const { notify } = useOutletContext()

  return (
    <>
      <AdminPageHeading title="Preparación del sorteo" subtitle="El sorteo se habilita cuando la rifa esté cerrada y todas las solicitudes resueltas." />
      <section className="admin-panel draw-panel">
        <div className="draw-panel__visual"><span><Icon name="shuffle" size={34} /></span><div className="draw-progress"><i /><i /><i /></div></div>
        <div className="draw-panel__content"><span className="status-pill status-pill--neutral">Aún no disponible</span><h2>El sorteo empieza al cerrar la rifa</h2><p>Antes de sortear, el equipo debe resolver todas las solicitudes pendientes y confirmar que hay suficientes números aprobados para cada premio.</p><ul><li><Icon name="check" size={16} /> Cerrar las ventas</li><li><Icon name="check" size={16} /> Resolver solicitudes pendientes</li><li><Icon name="check" size={16} /> Congelar la lista de números elegibles</li></ul><button className="button button--ink" type="button" onClick={() => notify('El sorteo requiere una rifa cerrada y conexión con el servidor.')} disabled>Preparar sorteo</button></div>
      </section>
    </>
  )
}

export default AdminDrawPage

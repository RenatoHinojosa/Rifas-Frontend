import { Link, useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'
import AdminTable from '../components/organisms/AdminTable.jsx'
import MetricCard from '../components/molecules/MetricCard.jsx'

function AdminDashboardPage() {
  const { requests, resolveRequest } = useOutletContext()
  const pendingCount = requests.filter((request) => request.status === 'Pendiente').length

  return (
    <>
      <AdminPageHeading title="Buenos días, equipo" subtitle="Aquí tienes el pulso de la rifa. Estos indicadores son ilustrativos." />
      <div className="metric-grid">
        <MetricCard label="Números aprobados" value="248" note="de 500 números de ejemplo" icon="check" />
        <MetricCard label="Por revisar" value={String(pendingCount).padStart(2, '0')} note="grupos pendientes de ejemplo" icon="clock" tone="gold" />
        <MetricCard label="Venta confirmada" value="$248.000" note="CLP · cifra demostrativa" icon="ticket" tone="coral" />
        <MetricCard label="Premios" value="3" note="1 premio principal" icon="gift" tone="green" />
      </div>
      <div className="dashboard-panels">
        <section className="admin-panel sales-panel">
          <div className="panel-heading"><div><h2>Ritmo de participaciones</h2><p>Números aprobados · datos ilustrativos</p></div><span className="panel-period">Últimos 7 días <Icon name="chevron" size={14} /></span></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div>
            <div className="chart-plot">
              <div className="chart-gridlines"><i /><i /><i /><i /><i /></div>
              <div className="chart-bars">{[38, 55, 46, 73, 62, 88, 69].map((height, index) => <div className="chart-column" key={index}><span className="chart-bar" style={{ height: `${height}%` }} /><small>{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'][index]}</small></div>)}</div>
            </div>
          </div>
          <div className="chart-legend"><span /><strong>Participaciones aprobadas</strong><small>Última actualización: demostración</small></div>
        </section>
        <section className="admin-panel progress-panel">
          <div className="panel-heading"><div><h2>Estado de la rifa</h2><p>Vista general</p></div><span className="live-status"><i /> Activa</span></div>
          <div className="progress-ring"><div><strong>49.6%</strong><span>de ejemplo</span></div></div>
          <div className="progress-stats"><span>Números aprobados <strong>248</strong></span><span>Números pendientes <strong>{pendingCount * 2 + 1}</strong></span><span>Meta ilustrativa <strong>500</strong></span></div>
          <Link className="soft-button" to="/admin/configuracion">Ver configuración</Link>
        </section>
      </div>
      <section className="admin-panel recent-panel">
        <div className="panel-heading"><div><h2>Solicitudes recientes</h2><p>Últimos grupos recibidos · datos ficticios</p></div><Link className="panel-link" to="/admin/solicitudes">Ver todas <Icon name="arrow" size={15} /></Link></div>
        <AdminTable requests={requests.slice(0, 4)} onResolve={resolveRequest} compact />
      </section>
    </>
  )
}

export default AdminDashboardPage

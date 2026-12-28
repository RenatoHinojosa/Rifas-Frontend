import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'
import AdminTable from '../components/organisms/AdminTable.jsx'

function AdminRequestsPage() {
  const { requests, resolveRequest, notify } = useOutletContext()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Todos')
  const filteredRequests = useMemo(() => requests.filter((request) => {
    const matchesStatus = filter === 'Todos' || request.status === filter
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || [request.name, request.phone, request.id, ...request.numbers].some((value) => value.toLowerCase().includes(query))
    return matchesStatus && matchesSearch
  }), [filter, requests, search])
  const numberCount = filteredRequests.reduce((sum, request) => sum + request.numbers.length, 0)

  return (
    <>
      <AdminPageHeading
        title="Solicitudes"
        subtitle="Revisa números solicitados y el estado de cada grupo."
        action={<button className="button button--ink" type="button" onClick={() => notify('La exportación estará disponible al conectar los datos.')}>Exportar datos <Icon name="arrow" size={15} /></button>}
      />
      <section className="admin-panel">
        <div className="requests-toolbar">
          <div className="admin-search"><Icon name="search" size={18} /><input type="search" placeholder="Buscar número, nombre o solicitud" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
          <label className="filter-select"><span className="sr-only">Filtrar por estado</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>Todos</option><option>Pendiente</option><option>Aprobado</option><option>Rechazado</option></select><Icon name="chevron" size={15} /></label>
        </div>
        <div className="panel-caption"><strong>{numberCount} números</strong><span>·</span><span>Una fila por número solicitado</span></div>
        <AdminTable requests={filteredRequests} onResolve={resolveRequest} />
      </section>
    </>
  )
}

export default AdminRequestsPage

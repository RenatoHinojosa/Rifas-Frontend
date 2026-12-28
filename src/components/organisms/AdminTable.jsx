import Icon from '../atoms/Icon.jsx'
import StatusBadge from '../molecules/StatusBadge.jsx'

function AdminTable({ requests, onResolve, compact = false }) {
  const records = requests.flatMap((request) => request.numbers.map((number) => ({ ...request, number })))

  return (
    <div className={`table-scroll${compact ? ' table-scroll--compact' : ''}`}>
      <table className="requests-table">
        <thead><tr><th>Número</th><th>Participante</th><th>Solicitud</th><th>Fecha</th><th>Estado</th><th><span className="sr-only">Acciones</span></th></tr></thead>
        <tbody>
          {records.length ? records.map((record) => (
            <tr key={`${record.id}-${record.number}`}>
              <td><strong className="table-number">{record.number}</strong></td>
              <td><span className="table-person">{record.name}</span><small>{record.phone}</small></td>
              <td><span className="request-id">{record.id}</span></td>
              <td>{record.date}</td>
              <td><StatusBadge status={record.status} /></td>
              <td>
                {record.status === 'Pendiente'
                  ? <button className="table-action" type="button" onClick={() => onResolve(record.id, 'Aprobado')}>Aprobar grupo</button>
                  : <button className="table-action table-action--quiet" type="button" onClick={() => onResolve(record.id, 'Detalle')}><Icon name="search" size={13} /> Ver detalle</button>}
              </td>
            </tr>
          )) : <tr><td className="table-empty" colSpan="6">No encontramos solicitudes con esos filtros.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export default AdminTable

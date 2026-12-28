import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminSidebar from '../components/organisms/AdminSidebar.jsx'
import AdminTopbar from '../components/organisms/AdminTopbar.jsx'
import { initialRequests } from '../data/demo.js'

function AdminLayout() {
  const [requests, setRequests] = useState(initialRequests)
  const [toast, setToast] = useState('')
  const pendingCount = requests.filter((request) => request.status === 'Pendiente').length

  const resolveRequest = (id, status) => {
    if (status === 'Detalle') {
      setToast(`Detalle visual de ${id}; no hay pagos reales asociados.`)
      return
    }
    setRequests((current) => current.map((request) => request.id === id ? { ...request, status } : request))
    setToast(`${id}: estado actualizado solo en esta demostración.`)
  }

  const notify = (message) => setToast(message)

  return (
    <div className="admin-shell">
      <AdminSidebar pendingCount={pendingCount} />
      <main className="admin-main">
        <AdminTopbar onNotify={notify} />
        <div className="admin-content">
          <Outlet context={{ requests, resolveRequest, pendingCount, notify }} />
          {toast && <div className="toast-message" role="status"><Icon name="spark" size={17} />{toast}<button type="button" aria-label="Cerrar aviso" onClick={() => setToast('')}><Icon name="close" size={15} /></button></div>}
        </div>
      </main>
    </div>
  )
}

export default AdminLayout

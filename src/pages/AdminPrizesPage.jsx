import { useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'

function AdminPrizesPage() {
  const { notify } = useOutletContext()

  return (
    <>
      <AdminPageHeading title="Premios" subtitle="Administra los premios publicados para esta rifa." />
      <div className="prize-admin-grid">
        <section className="admin-panel prize-admin-card">
          <div className="prize-admin-art"><span><Icon name="gift" size={34} /></span></div>
          <div className="prize-admin-card__body"><div className="prize-admin-card__top"><span className="status-pill status-pill--soon">Principal</span><span className="prize-position">Posición 1</span></div><h2>Premio por anunciar</h2><p>Agrega una imagen y una descripción para que las personas sepan qué pueden ganar.</p><button className="soft-button" type="button" onClick={() => notify('La edición de premios es solo visual en esta demostración.')}>Editar premio</button></div>
        </section>
        <section className="admin-panel prize-add-card"><span className="prize-add-icon"><Icon name="plus" size={22} /></span><h2>Agrega otro premio</h2><p>Los nuevos premios se mostrarán en el orden de publicación.</p><button className="button button--ink" type="button" onClick={() => notify('La edición de premios es solo visual en esta demostración.')}>Añadir premio</button></section>
      </div>
    </>
  )
}

export default AdminPrizesPage

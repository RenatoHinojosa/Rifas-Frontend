import { useOutletContext } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import AdminPageHeading from '../components/organisms/AdminPageHeading.jsx'

function AdminSettingsPage() {
  const { notify } = useOutletContext()

  return (
    <>
      <AdminPageHeading title="Configuración de la rifa" subtitle="Revisa los datos generales antes de publicar una rifa." />
      <section className="admin-panel settings-panel">
        <div className="settings-panel__heading"><span className="aside-icon"><Icon name="settings" size={22} /></span><div><h2>Información general</h2><p>Estos campos estarán disponibles al configurar una rifa real.</p></div></div>
        <div className="settings-fields"><label>Nombre de la rifa<input value="Rifa demostrativa" readOnly /></label><label>Valor por número<input value="$1.000 CLP" readOnly /></label><label>Fecha del sorteo<input value="Por definir" readOnly /></label><label>Estado de la rifa<input value="Activa · ejemplo" readOnly /></label><label className="settings-field--wide">Descripción<textarea value="Esta vista contiene datos ficticios y no representa una rifa publicada." readOnly rows="3" /></label></div>
        <div className="settings-footer"><p>Las instrucciones de transferencia y el contacto de WhatsApp se configurarían aquí.</p><button className="button button--ink" type="button" onClick={() => notify('Los cambios no se guardan en esta demostración.')}>Editar configuración</button></div>
      </section>
    </>
  )
}

export default AdminSettingsPage

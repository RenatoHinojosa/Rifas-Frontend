function AdminPageHeading({ title, subtitle, action }) {
  return (
    <div className="admin-page-heading">
      <div>
        <p className="section-kicker">Lunes, 28 de diciembre</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

export default AdminPageHeading

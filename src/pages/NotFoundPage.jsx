import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="section-kicker">Página no encontrada</p>
      <h1>No encontramos ese lugar.</h1>
      <Link className="button button--ink" to="/">Volver al inicio</Link>
    </main>
  )
}

export default NotFoundPage

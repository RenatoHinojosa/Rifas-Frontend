import { Outlet } from 'react-router-dom'
import PublicFooter from '../components/organisms/PublicFooter.jsx'
import PublicHeader from '../components/organisms/PublicHeader.jsx'

function PublicLayout() {
  return (
    <div className="public-site">
      <PublicHeader />
      <Outlet />
      <PublicFooter />
    </div>
  )
}

export default PublicLayout

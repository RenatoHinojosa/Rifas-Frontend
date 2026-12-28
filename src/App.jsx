import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import AdminAuditPage from './pages/AdminAuditPage.jsx'
import AdminDashboardPage from './pages/AdminDashboardPage.jsx'
import AdminDrawPage from './pages/AdminDrawPage.jsx'
import AdminHistoryPage from './pages/AdminHistoryPage.jsx'
import AdminPrizesPage from './pages/AdminPrizesPage.jsx'
import AdminRequestsPage from './pages/AdminRequestsPage.jsx'
import AdminSettingsPage from './pages/AdminSettingsPage.jsx'
import AdminUsersPage from './pages/AdminUsersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PublicHomePage from './pages/PublicHomePage.jsx'
import PurchasePage from './pages/PurchasePage.jsx'
import AdminLayout from './templates/AdminLayout.jsx'
import PublicLayout from './templates/PublicLayout.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<PublicHomePage />} />
          <Route path="participar" element={<PurchasePage />} />
        </Route>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="solicitudes" element={<AdminRequestsPage />} />
          <Route path="premios" element={<AdminPrizesPage />} />
          <Route path="sorteo" element={<AdminDrawPage />} />
          <Route path="configuracion" element={<AdminSettingsPage />} />
          <Route path="historial" element={<AdminHistoryPage />} />
          <Route path="auditoria" element={<AdminAuditPage />} />
          <Route path="usuarios" element={<AdminUsersPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

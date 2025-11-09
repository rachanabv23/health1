import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useMediaQuery } from './hooks/useMediaQuery'
import Header from './components/Header'
import BottomNavbar from './components/BottomNavbar'
import HomePage from './pages/HomePage'
import HospitalSearchPage from './pages/HospitalSearchPage'
import HospitalDetailPage from './pages/HospitalDetailPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import HospitalForm from './pages/admin/HospitalForm'
import HospitalListTable from './pages/admin/HospitalListTable'
import RequestManagement from './pages/admin/RequestManagement'

function App() {
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Header */}
      {!isMobile && <Header />}
      
      {/* Main Content */}
      <main className={`${isMobile ? 'pb-16' : 'pt-16'}`}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<HospitalSearchPage />} />
          <Route path="/hospital/:id" element={<HospitalDetailPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/hospitals" element={<HospitalListTable />} />
          <Route path="/admin/hospitals/new" element={<HospitalForm />} />
          <Route path="/admin/hospitals/edit/:id" element={<HospitalForm />} />
          <Route path="/admin/requests" element={<RequestManagement />} />
        </Routes>
      </main>
      
      {/* Mobile Bottom Navigation */}
      {isMobile && <BottomNavbar />}
    </div>
  )
}

export default App
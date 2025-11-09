import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { setupAdminUser } from './utils/adminSetup'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import LandingPage from './pages/landing/LandingPage'

// Import all your pages...
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import OwnerLogin from './pages/owner/OwnerLogin'
import OwnerSignup from './pages/owner/OwnerSignup'
import OwnerDashboard from './pages/owner/OwnerDashboard'
import EmployeeLogin from './pages/employee/EmployeeLogin'
import EmployeeSignup from './pages/employee/EmployeeSignup'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import HouseOwnerLogin from './pages/houseowner/HouseOwnerLogin'
import HouseOwnerSignup from './pages/houseowner/HouseOwnerSignup'
import HouseOwnerDashboard from './pages/houseowner/HouseOwnerDashboard'
import WaitingVerification from './pages/common/WaitingVerification'

import './styles/common.css'
import './styles/landing.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [user, setUser] = useState(null)
  const [activeModal, setActiveModal] = useState(null)
  const [adminReady, setAdminReady] = useState(false)

  useEffect(() => {
    initializeApp()
  }, [])

  const initializeApp = async () => {
    try {
      // Setup admin user automatically
      await setupAdminUser()
      setAdminReady(true)
      console.log('✅ Admin setup completed')
      
      // Load user from localStorage
      const savedUser = localStorage.getItem('worktrackpro_user')
      const savedTheme = localStorage.getItem('worktrackpro_theme')
      
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
      if (savedTheme === 'dark') {
        setDarkMode(true)
        document.body.classList.add('dark-mode')
      }
    } catch (error) {
      console.error('App initialization error:', error)
      setAdminReady(true) // Continue even if admin setup fails
    }
  }

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    
    if (newDarkMode) {
      document.body.classList.add('dark-mode')
      localStorage.setItem('worktrackpro_theme', 'dark')
    } else {
      document.body.classList.remove('dark-mode')
      localStorage.setItem('worktrackpro_theme', 'light')
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('worktrackpro_user')
  }

  const closeModal = () => {
    setActiveModal(null)
  }

  const renderModal = () => {
    switch (activeModal) {
      case 'admin':
        return <AdminLogin setUser={setUser} onClose={closeModal} />
      case 'owner':
        return <OwnerLogin setUser={setUser} onClose={closeModal} />
      case 'employee':
        return <EmployeeLogin setUser={setUser} onClose={closeModal} />
      case 'houseowner':
        return <HouseOwnerLogin setUser={setUser} onClose={closeModal} />
      default:
        return null
    }
  }

  // Show loading while setting up admin
  if (!adminReady) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-spinner">⚙️</div>
          <h2>Setting up WorkTrackPro...</h2>
          <p>Initializing admin system</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
        <Navbar 
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          user={user}
          onLogout={handleLogout}
          onAdminLogin={() => setActiveModal('admin')}
          onOwnerLogin={() => setActiveModal('owner')}
          onEmployeeLogin={() => setActiveModal('employee')}
          onHouseOwnerLogin={() => setActiveModal('houseowner')}
        />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <LandingPage 
                onAdminLogin={() => setActiveModal('admin')}
                onOwnerLogin={() => setActiveModal('owner')}
                onEmployeeLogin={() => setActiveModal('employee')}
                onHouseOwnerLogin={() => setActiveModal('houseowner')}
              />
            } />
            
            <Route path="/admin/login" element={<AdminLogin setUser={setUser} onClose={closeModal} />} />
            <Route path="/admin/dashboard" element={
              user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
            } />
            
            <Route path="/owner/login" element={<OwnerLogin setUser={setUser} onClose={closeModal} />} />
            <Route path="/owner/signup" element={<OwnerSignup />} />
            <Route path="/owner/dashboard" element={
              user?.role === 'owner' && user?.verified ? <OwnerDashboard /> : <Navigate to="/" />
            } />
            
            <Route path="/employee/login" element={<EmployeeLogin setUser={setUser} onClose={closeModal} />} />
            <Route path="/employee/signup" element={<EmployeeSignup />} />
            <Route path="/employee/dashboard" element={
              user?.role === 'employee' && user?.verified ? <EmployeeDashboard /> : <Navigate to="/" />
            } />
            
            <Route path="/houseowner/login" element={<HouseOwnerLogin setUser={setUser} onClose={closeModal} />} />
            <Route path="/houseowner/signup" element={<HouseOwnerSignup />} />
            <Route path="/houseowner/dashboard" element={
              user?.role === 'houseowner' ? <HouseOwnerDashboard /> : <Navigate to="/" />
            } />
            
            <Route path="/waiting-verification" element={<WaitingVerification />} />
          </Routes>
        </main>

        {renderModal()}
        <Footer />
      </div>
    </Router>
  )
}

export default App
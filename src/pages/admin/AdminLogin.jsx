import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithEmailPassword, getUserByUid } from '../../utils/auth'

const AdminLogin = ({ setUser, onClose }) => {
  const [formData, setFormData] = useState({ 
    email: 'arunkumarselvam39@gmail.com', 
    password: 'Arun9658@@' 
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const user = await loginWithEmailPassword(formData.email, formData.password)
      const userData = await getUserByUid(user.uid)
      
      if (userData && userData.role === 'admin') {
        setUser(userData)
        localStorage.setItem('worktrackpro_user', JSON.stringify(userData))
        onClose()
        navigate('/admin/dashboard')
      } else {
        alert('Admin access not configured. Please contact system administrator.')
      }
    } catch (error) {
      alert('Login failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay-fixed" onClick={(e) => e.stopPropagation()}>
      <div className="modal-content-fixed" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>👑 Admin Login</h2>
          <button className="modal-close-btn" onClick={onClose} disabled={loading}>
            ✕
          </button>
        </div>
        
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div>
              <label>Email</label>
              <input
                type="email"
                className="modal-input"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                disabled={loading}
              />
            </div>
            
            <div>
              <label>Password</label>
              <input
                type="password"
                className="modal-input"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                disabled={loading}
              />
            </div>
            
            <button type="submit" className="modal-submit-btn" disabled={loading}>
              {loading ? '🔄 Logging in...' : '🔑 Login as Admin'}
            </button>
          </form>
        </div>
        
        <div className="modal-footer">
          Auto-configured admin access
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
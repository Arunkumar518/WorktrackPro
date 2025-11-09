import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithEmailPassword, getUserByUid } from '../../utils/auth'

const EmployeeLogin = ({ setUser, onClose }) => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const user = await loginWithEmailPassword(formData.email, formData.password)
      const userData = await getUserByUid(user.uid)
      
      if (userData && userData.role === 'employee') {
        if (userData.verified) {
          setUser(userData)
          localStorage.setItem('worktrackpro_user', JSON.stringify(userData))
          // Clear form
          setFormData({ email: '', password: '' })
          onClose()
          navigate('/employee/dashboard')
        } else {
          alert('Your account is pending owner verification. Please wait for approval.')
        }
      } else {
        alert('Invalid credentials or user not found!')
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
          <h2>👷 Employee Login</h2>
          <button className="modal-close-btn" onClick={onClose} disabled={loading}>✕</button>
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
                placeholder="Enter your email"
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
                placeholder="Enter your password"
                required
                disabled={loading}
              />
            </div>
            
            <button type="submit" className="modal-submit-btn" disabled={loading}>
              {loading ? '🔄 Logging in...' : '🔑 Login as Employee'}
            </button>
          </form>
        </div>
        
        <div className="modal-footer">
          <span>New employee? </span>
          <a href="/employee/signup" onClick={onClose}>Register here</a>
        </div>
      </div>
    </div>
  )
}

export default EmployeeLogin
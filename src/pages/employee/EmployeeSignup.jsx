import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerWithEmailPassword } from '../../utils/auth'

const EmployeeSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    position: '',
    ownerCode: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const employeeData = {
        name: formData.name,
        phone: formData.phone,
        position: formData.position,
        ownerCode: formData.ownerCode,
        role: 'employee',
        verified: false
      }

      // Register with Firebase Auth + Firestore
      await registerWithEmailPassword(formData.email, formData.password, employeeData)
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        position: '',
        ownerCode: ''
      })
      
      alert('Employee registration successful! Waiting for owner verification.')
      navigate('/waiting-verification')
    } catch (error) {
      alert('Registration failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '500px', margin: '0 auto' }}>
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>👷 Employee Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Enter your full name"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Create a password"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-input"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="Enter your phone number"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Position</label>
            <select
              className="form-select"
              value={formData.position}
              onChange={(e) => setFormData({...formData, position: e.target.value})}
              required
              disabled={loading}
            >
              <option value="">Select Position</option>
              <option value="Cleaner">Cleaner</option>
              <option value="Security">Security Guard</option>
              <option value="Maintenance">Maintenance Staff</option>
              <option value="Supervisor">Supervisor</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Owner Code</label>
            <input
              type="text"
              className="form-input"
              value={formData.ownerCode}
              onChange={(e) => setFormData({...formData, ownerCode: e.target.value})}
              placeholder="Enter your owner's unique code"
              required
              disabled={loading}
            />
            <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
              Get this code from your owner after they are verified by admin
            </small>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? '🔄 Registering...' : '📝 Register as Employee'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          Already have an account? <a href="/employee/login" style={{ color: '#3b82f6' }}>Login here</a>
        </div>
      </div>
    </div>
  )
}

export default EmployeeSignup
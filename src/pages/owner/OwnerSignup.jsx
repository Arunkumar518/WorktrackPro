import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerWithEmailPassword, generateUniqueCode } from '../../utils/auth'

const OwnerSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    company: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const ownerCode = generateUniqueCode(formData.name)
      const ownerData = {
        name: formData.name,
        phone: formData.phone,
        company: formData.company,
        role: 'owner',
        verified: false,
        ownerCode: ownerCode
      }

      // Register with Firebase Auth + Firestore
      await registerWithEmailPassword(formData.email, formData.password, ownerData)
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        company: ''
      })
      
      alert('Owner registration successful! Waiting for admin verification.')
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
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🏢 Owner Registration</h2>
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
            <label className="form-label">Company Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              placeholder="Enter your company name"
              required
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? '🔄 Registering...' : '📝 Register as Owner'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          Already have an account? <a href="/owner/login" style={{ color: '#3b82f6' }}>Login here</a>
        </div>
      </div>
    </div>
  )
}

export default OwnerSignup
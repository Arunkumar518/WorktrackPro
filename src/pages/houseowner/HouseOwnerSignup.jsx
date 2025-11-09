import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerWithEmailPassword } from '../../utils/auth'

const HouseOwnerSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    propertyType: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const houseOwnerData = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        propertyType: formData.propertyType,
        role: 'houseowner',
        verified: true // House owners don't need verification
      }

      // Register with Firebase Auth + Firestore
      await registerWithEmailPassword(formData.email, formData.password, houseOwnerData)
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        propertyType: ''
      })
      
      alert('House Owner registration successful!')
      navigate('/houseowner/dashboard')
    } catch (error) {
      alert('Registration failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '500px', margin: '0 auto' }}>
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🏠 House Owner Registration</h2>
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
            <label className="form-label">Address</label>
            <input
              type="text"
              className="form-input"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Enter your property address"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Property Type</label>
            <select
              className="form-select"
              value={formData.propertyType}
              onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
              required
              disabled={loading}
            >
              <option value="">Select Property Type</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
              <option value="Commercial">Commercial Building</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? '🔄 Registering...' : '📝 Register as House Owner'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          Already have an account? <a href="/houseowner/login" style={{ color: '#3b82f6' }}>Login here</a>
        </div>
      </div>
    </div>
  )
}

export default HouseOwnerSignup
import React from 'react'
import { Link } from 'react-router-dom'

const WaitingVerification = () => {
  return (
    <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⏳</div>
        <h2 style={{ marginBottom: '15px' }}>Waiting for Admin Verification</h2>
        <p style={{ color: '#6b7280', lineHeight: '1.6', marginBottom: '25px' }}>
          Your registration has been submitted successfully! Your account is currently pending verification by our admin team. 
          You will receive a unique owner code once your account is approved.
        </p>
        <div style={{ background: '#f3f4f6', padding: '15px', borderRadius: '8px', marginBottom: '25px' }}>
          <strong>What happens next?</strong>
          <ul style={{ textAlign: 'left', marginTop: '10px', paddingLeft: '20px' }}>
            <li>Admin will review your registration</li>
            <li>You'll receive a unique owner code</li>
            <li>Employees can register using your code</li>
            <li>You'll be able to assign work tasks</li>
          </ul>
        </div>
        <Link to="/" className="btn btn-primary">
          🏠 Return to Home
        </Link>
      </div>
    </div>
  )
}

export default WaitingVerification
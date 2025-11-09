import React, { useState, useEffect } from 'react'
import { 
  getPendingOwnersRealTime,
  getPendingEmployeesRealTime,
  getPendingHouseOwnersRealTime,
  getVerifiedOwnersRealTime,
  getVerificationRequestsRealTime,
  getRemoveRequestsRealTime,
  verifyOwner,
  verifyEmployee,
  verifyHouseOwner,
  deleteUserAccount,
  handleRemoveRequest
} from '../../utils/auth'
import '../../styles/admin.css'

const AdminDashboard = () => {
  const [pendingOwners, setPendingOwners] = useState([])
  const [verifiedOwners, setVerifiedOwners] = useState([])
  const [pendingEmployees, setPendingEmployees] = useState([])
  const [pendingHouseOwners, setPendingHouseOwners] = useState([])
  const [verificationRequests, setVerificationRequests] = useState([])
  const [removeRequests, setRemoveRequests] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Set up real-time listeners
    const unsubscribeOwners = getPendingOwnersRealTime(setPendingOwners)
    const unsubscribeEmployees = getPendingEmployeesRealTime(setPendingEmployees)
    const unsubscribeHouseOwners = getPendingHouseOwnersRealTime(setPendingHouseOwners)
    const unsubscribeVerified = getVerifiedOwnersRealTime(setVerifiedOwners)
    const unsubscribeVerificationRequests = getVerificationRequestsRealTime(setVerificationRequests)
    const unsubscribeRemoveRequests = getRemoveRequestsRealTime(setRemoveRequests)

    // Simulate loading completion
    setTimeout(() => setLoading(false), 2000)

    // Cleanup listeners
    return () => {
      unsubscribeOwners()
      unsubscribeEmployees()
      unsubscribeHouseOwners()
      unsubscribeVerified()
      unsubscribeVerificationRequests()
      unsubscribeRemoveRequests()
    }
  }, [])

  // Verification Functions
  const handleVerifyOwner = async (ownerId, ownerData) => {
    try {
      await verifyOwner(ownerId)
      alert(`Owner ${ownerData.name} has been verified! ✅`)
    } catch (error) {
      alert('Error verifying owner: ' + error.message)
    }
  }

  const handleVerifyEmployee = async (employeeId, employeeData) => {
    try {
      await verifyEmployee(employeeId)
      alert(`Employee ${employeeData.name} has been verified! ✅`)
    } catch (error) {
      alert('Error verifying employee: ' + error.message)
    }
  }

  const handleVerifyHouseOwner = async (houseOwnerId, houseOwnerData) => {
    try {
      await verifyHouseOwner(houseOwnerId)
      alert(`House Owner ${houseOwnerData.name} has been verified! ✅`)
    } catch (error) {
      alert('Error verifying house owner: ' + error.message)
    }
  }

  // Delete User Functions
  const handleDeleteUser = async (userId, userEmail, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      try {
        await deleteUserAccount(userId, userEmail)
        alert(`User ${userName} has been deleted! 🗑️`)
      } catch (error) {
        alert('Error deleting user: ' + error.message)
      }
    }
  }

  // Verification Request Functions
  const handleApproveVerification = async (requestId, requestData) => {
    try {
      // Update owner verification status
      await verifyOwner(requestData.ownerId)
      alert(`✅ ${requestData.ownerName} has been verified! Blue tick added.`)
    } catch (error) {
      alert('Error approving verification: ' + error.message)
    }
  }

  const handleRejectVerification = async (requestId) => {
    try {
      // In a real app, you'd update the request status in Firestore
      alert('Verification request rejected!')
    } catch (error) {
      alert('Error rejecting verification: ' + error.message)
    }
  }

  // Remove Request Functions
  const handleApproveRemove = async (requestId, requestData) => {
    if (window.confirm(`Are you sure you want to remove ${requestData.employeeName}?`)) {
      try {
        await handleRemoveRequest(requestId, true)
        alert(`Employee ${requestData.employeeName} has been removed! 🗑️`)
      } catch (error) {
        alert('Error removing employee: ' + error.message)
      }
    }
  }

  const handleRejectRemove = async (requestId) => {
    try {
      await handleRemoveRequest(requestId, false)
      alert('Remove request rejected!')
    } catch (error) {
      alert('Error rejecting remove request: ' + error.message)
    }
  }

  // Stats Calculation with Live Data
  const stats = {
    totalUsers: pendingOwners.length + verifiedOwners.length + pendingEmployees.length + pendingHouseOwners.length,
    pendingVerifications: pendingOwners.length + pendingEmployees.length + pendingHouseOwners.length,
    verifiedOwners: verifiedOwners.length,
    pendingRequests: verificationRequests.filter(req => req.status === 'pending').length,
    removeRequests: removeRequests.filter(req => req.status === 'pending').length,
    totalEmployees: pendingEmployees.length,
    totalHouseOwners: pendingHouseOwners.length
  }

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner">🔄</div>
            <h3>Loading Live Dashboard...</h3>
            <p>Connecting to Firebase...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="admin-header">
          <h1>👑 Admin Dashboard</h1>
          <p>Live System Management - Real-time Firebase Data</p>
          <div className="live-indicator">
            <span className="live-dot"></span>
            LIVE DATA
          </div>
        </div>

        {/* Stats Overview */}
        <div className="dashboard-stats">
          <div className="stat-card" onClick={() => setActiveTab('overview')}>
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('owners')}>
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pendingVerifications}</h3>
              <p>Pending Verifications</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('verified')}>
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.verifiedOwners}</h3>
              <p>Verified Owners</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('remove-requests')}>
            <div className="stat-icon">🗑️</div>
            <div className="stat-info">
              <h3>{stats.removeRequests}</h3>
              <p>Remove Requests</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="admin-tabs">
          <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('overview')}>📊 Overview</button>
          <button className={`tab-btn ${activeTab === 'owners' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('owners')}>🏢 Owners ({pendingOwners.length})</button>
          <button className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('employees')}>👷 Employees ({pendingEmployees.length})</button>
          <button className={`tab-btn ${activeTab === 'houseowners' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('houseowners')}>🏠 House Owners ({pendingHouseOwners.length})</button>
          <button className={`tab-btn ${activeTab === 'verification-requests' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('verification-requests')}>📨 Verify Requests ({stats.pendingRequests})</button>
          <button className={`tab-btn ${activeTab === 'remove-requests' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('remove-requests')}>🗑️ Remove Requests ({stats.removeRequests})</button>
          <button className={`tab-btn ${activeTab === 'verified' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('verified')}>✅ Verified ({verifiedOwners.length})</button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>📊 Live System Overview</h2>
            <div className="overview-grid">
              <div className="overview-card">
                <h3>Real-time Statistics</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">{stats.totalUsers}</span>
                    <span className="stat-label">Total Users</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{stats.verifiedOwners}</span>
                    <span className="stat-label">Verified Owners</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{stats.totalEmployees}</span>
                    <span className="stat-label">Total Employees</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{stats.totalHouseOwners}</span>
                    <span className="stat-label">House Owners</span>
                  </div>
                </div>
              </div>
              
              <div className="overview-card">
                <h3>Pending Actions</h3>
                <div className="pending-actions">
                  <div className="action-item" onClick={() => setActiveTab('owners')}>
                    <span className="action-icon">🏢</span>
                    <div className="action-info">
                      <strong>{pendingOwners.length} Owner Verifications</strong>
                      <span>Waiting for approval</span>
                    </div>
                  </div>
                  <div className="action-item" onClick={() => setActiveTab('employees')}>
                    <span className="action-icon">👷</span>
                    <div className="action-info">
                      <strong>{pendingEmployees.length} Employee Verifications</strong>
                      <span>Waiting for approval</span>
                    </div>
                  </div>
                  <div className="action-item" onClick={() => setActiveTab('verification-requests')}>
                    <span className="action-icon">📨</span>
                    <div className="action-info">
                      <strong>{stats.pendingRequests} Verification Requests</strong>
                      <span>From owners</span>
                    </div>
                  </div>
                  <div className="action-item" onClick={() => setActiveTab('remove-requests')}>
                    <span className="action-icon">🗑️</span>
                    <div className="action-info">
                      <strong>{stats.removeRequests} Remove Requests</strong>
                      <span>Employee removal requests</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Owners Tab */}
        {activeTab === 'owners' && (
          <div className="tab-content">
            <h2>⏳ Pending Owner Verifications ({pendingOwners.length})</h2>
            {pendingOwners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎉</div>
                <h3>No pending owner verifications</h3>
                <p>All owner registrations are processed</p>
              </div>
            ) : (
              <div className="users-grid">
                {pendingOwners.map(owner => (
                  <div key={owner.id} className="user-card pending">
                    <div className="user-info">
                      <h3>{owner.name}</h3>
                      <p><strong>Email:</strong> {owner.email}</p>
                      <p><strong>Phone:</strong> {owner.phone}</p>
                      <p><strong>Company:</strong> {owner.company}</p>
                      <p><strong>Owner Code:</strong> <code>{owner.ownerCode}</code></p>
                      <p><strong>Registered:</strong> {new Date(owner.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-success"
                        onClick={() => handleVerifyOwner(owner.id, owner)}
                      >
                        ✅ Verify Owner
                      </button>
                      <button 
                        className="btn btn-error"
                        onClick={() => handleDeleteUser(owner.id, owner.email, owner.name)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Employees Tab */}
        {activeTab === 'employees' && (
          <div className="tab-content">
            <h2>👷 Pending Employee Verifications ({pendingEmployees.length})</h2>
            {pendingEmployees.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">👍</div>
                <h3>No pending employee verifications</h3>
                <p>All employee registrations are processed</p>
              </div>
            ) : (
              <div className="users-grid">
                {pendingEmployees.map(employee => (
                  <div key={employee.id} className="user-card pending">
                    <div className="user-info">
                      <h3>{employee.name}</h3>
                      <p><strong>Email:</strong> {employee.email}</p>
                      <p><strong>Phone:</strong> {employee.phone}</p>
                      <p><strong>Position:</strong> {employee.position}</p>
                      <p><strong>Owner Code:</strong> <code>{employee.ownerCode}</code></p>
                      <p><strong>Registered:</strong> {new Date(employee.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-success"
                        onClick={() => handleVerifyEmployee(employee.id, employee)}
                      >
                        ✅ Verify Employee
                      </button>
                      <button 
                        className="btn btn-error"
                        onClick={() => handleDeleteUser(employee.id, employee.email, employee.name)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* House Owners Tab */}
        {activeTab === 'houseowners' && (
          <div className="tab-content">
            <h2>🏠 Pending House Owner Verifications ({pendingHouseOwners.length})</h2>
            {pendingHouseOwners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏡</div>
                <h3>No pending house owner verifications</h3>
                <p>All house owner registrations are processed</p>
              </div>
            ) : (
              <div className="users-grid">
                {pendingHouseOwners.map(houseOwner => (
                  <div key={houseOwner.id} className="user-card pending">
                    <div className="user-info">
                      <h3>{houseOwner.name}</h3>
                      <p><strong>Email:</strong> {houseOwner.email}</p>
                      <p><strong>Phone:</strong> {houseOwner.phone}</p>
                      <p><strong>Address:</strong> {houseOwner.address}</p>
                      <p><strong>Property Type:</strong> {houseOwner.propertyType}</p>
                      <p><strong>Registered:</strong> {new Date(houseOwner.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-success"
                        onClick={() => handleVerifyHouseOwner(houseOwner.id, houseOwner)}
                      >
                        ✅ Verify House Owner
                      </button>
                      <button 
                        className="btn btn-error"
                        onClick={() => handleDeleteUser(houseOwner.id, houseOwner.email, houseOwner.name)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Verification Requests Tab */}
        {activeTab === 'verification-requests' && (
          <div className="tab-content">
            <h2>📨 Verification Requests ({stats.pendingRequests})</h2>
            {stats.pendingRequests === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📨</div>
                <h3>No verification requests</h3>
                <p>Owner verification requests will appear here</p>
              </div>
            ) : (
              <div className="users-grid">
                {verificationRequests
                  .filter(req => req.status === 'pending')
                  .map(request => (
                  <div key={request.id} className="user-card pending">
                    <div className="user-info">
                      <h3>{request.ownerName} 🔵</h3>
                      <p><strong>Email:</strong> {request.ownerEmail}</p>
                      <p><strong>Request Type:</strong> {request.type?.replace('_', ' ').toUpperCase()}</p>
                      <p><strong>Description:</strong> {request.description}</p>
                      <p><strong>Urgency:</strong> 
                        <span className={`priority ${request.urgency}`}>{request.urgency}</span>
                      </p>
                      <p><strong>Submitted:</strong> {new Date(request.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-success"
                        onClick={() => handleApproveVerification(request.id, request)}
                      >
                        ✅ Approve & Verify
                      </button>
                      <button 
                        className="btn btn-error"
                        onClick={() => handleRejectVerification(request.id)}
                      >
                        ❌ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Remove Requests Tab */}
        {activeTab === 'remove-requests' && (
          <div className="tab-content">
            <h2>🗑️ Employee Remove Requests ({stats.removeRequests})</h2>
            {stats.removeRequests === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🗑️</div>
                <h3>No remove requests</h3>
                <p>Employee remove requests will appear here</p>
              </div>
            ) : (
              <div className="users-grid">
                {removeRequests
                  .filter(req => req.status === 'pending')
                  .map(request => (
                  <div key={request.id} className="user-card pending">
                    <div className="user-info">
                      <h3>Remove: {request.employeeName}</h3>
                      <p><strong>Requested by:</strong> {request.ownerName} ({request.ownerEmail})</p>
                      <p><strong>Employee Email:</strong> {request.employeeEmail}</p>
                      <p><strong>Reason:</strong> {request.reason}</p>
                      <p><strong>Requested:</strong> {new Date(request.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <button 
                        className="btn btn-error"
                        onClick={() => handleApproveRemove(request.id, request)}
                      >
                        🗑️ Approve & Remove
                      </button>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => handleRejectRemove(request.id)}
                      >
                        ❌ Reject Request
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Verified Owners Tab */}
        {activeTab === 'verified' && (
          <div className="tab-content">
            <h2>✅ Verified Owners ({verifiedOwners.length})</h2>
            {verifiedOwners.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">👑</div>
                <h3>No verified owners yet</h3>
                <p>Approved owners will appear here</p>
              </div>
            ) : (
              <div className="users-grid">
                {verifiedOwners.map(owner => (
                  <div key={owner.id} className="user-card verified">
                    <div className="user-info">
                      <h3>{owner.name} ✅</h3>
                      <p><strong>Company:</strong> {owner.company}</p>
                      <p><strong>Owner Code:</strong> <code>{owner.ownerCode}</code></p>
                      <p><strong>Email:</strong> {owner.email}</p>
                      <p><strong>Phone:</strong> {owner.phone}</p>
                      <p><strong>Verified:</strong> {new Date(owner.verifiedAt || owner.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <div className="owner-code">
                        <strong>Employee Registration Code:</strong>
                        <div className="code-display">{owner.ownerCode}</div>
                      </div>
                      <button 
                        className="btn btn-error"
                        onClick={() => handleDeleteUser(owner.id, owner.email, owner.name)}
                      >
                        🗑️ Delete Owner
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
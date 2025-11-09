import React, { useState, useEffect } from 'react'
import { getAllFromStorage, saveToStorage, registerEmployeeWithCodeLocal } from '../../utils/auth'
import '../../styles/owner.css'

const OwnerDashboard = () => {
  const [user] = useState(JSON.parse(localStorage.getItem('worktrackpro_user')))
  const [employees, setEmployees] = useState([])
  const [tasks, setTasks] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [showAddEmployee, setShowAddEmployee] = useState(false)
  const [showAssignTask, setShowAssignTask] = useState(false)
  const [showVerificationRequest, setShowVerificationRequest] = useState(false)
  
  const [newEmployee, setNewEmployee] = useState({
    name: '', email: '', password: '', phone: '', position: ''
  })
  
  const [newTask, setNewTask] = useState({
    title: '', description: '', employeeId: '', location: '', 
    houseDetails: '', deadline: '', priority: 'medium'
  })

  const [verificationRequest, setVerificationRequest] = useState({
    type: 'feature_access',
    description: '',
    urgency: 'normal'
  })

  useEffect(() => {
    loadEmployees()
    loadTasks()
  }, [])

  const loadEmployees = () => {
    const ownerEmployees = getAllFromStorage(`owner_${user.id}_employees`) || []
    setEmployees(ownerEmployees)
  }

  const loadTasks = () => {
    const ownerTasks = getAllFromStorage(`owner_${user.id}_tasks`) || []
    setTasks(ownerTasks)
  }

  // Employee Management
  const handleAddEmployee = (e) => {
    e.preventDefault()
    try {
      const employee = registerEmployeeWithCodeLocal(newEmployee, user.ownerCode)
      alert(`Employee ${employee.name} registered successfully! They need to login and wait for your verification.`)
      setNewEmployee({ name: '', email: '', password: '', phone: '', position: '' })
      setShowAddEmployee(false)
      loadEmployees()
    } catch (error) {
      alert('Error: ' + error.message)
    }
  }

  const verifyEmployee = (employeeId) => {
    const users = getAllFromStorage('worktrackpro_users')
    const updatedUsers = users.map(u => 
      u.id === employeeId ? { ...u, verified: true, verifiedAt: new Date().toISOString() } : u
    )
    saveToStorage('worktrackpro_users', updatedUsers)
    loadEmployees()
    alert('Employee verified successfully! ✅')
  }

  // Task Management
  const handleAssignTask = (e) => {
    e.preventDefault()
    try {
      const task = {
        ...newTask,
        id: Date.now().toString(),
        ownerId: user.id,
        status: 'assigned',
        assignedAt: new Date().toISOString(),
        completed: false
      }

      const ownerTasks = getAllFromStorage(`owner_${user.id}_tasks`) || []
      ownerTasks.push(task)
      saveToStorage(`owner_${user.id}_tasks`, ownerTasks)
      
      alert('Task assigned successfully! 📋')
      setNewTask({
        title: '', description: '', employeeId: '', location: '', 
        houseDetails: '', deadline: '', priority: 'medium'
      })
      setShowAssignTask(false)
      loadTasks()
    } catch (error) {
      alert('Error assigning task: ' + error.message)
    }
  }

  // Verification Request to Admin
  const handleVerificationRequest = (e) => {
    e.preventDefault()
    try {
      const request = {
        ...verificationRequest,
        id: Date.now().toString(),
        ownerId: user.id,
        ownerName: user.name,
        ownerEmail: user.email,
        status: 'pending',
        submittedAt: new Date().toISOString()
      }

      const allRequests = getAllFromStorage('verification_requests') || []
      allRequests.push(request)
      saveToStorage('verification_requests', allRequests)
      
      alert('Verification request sent to admin! 📨')
      setVerificationRequest({ type: 'feature_access', description: '', urgency: 'normal' })
      setShowVerificationRequest(false)
    } catch (error) {
      alert('Error sending request: ' + error.message)
    }
  }

  // Stats Calculation
  const stats = {
    totalEmployees: employees.length,
    verifiedEmployees: employees.filter(emp => emp.verified).length,
    pendingTasks: tasks.filter(task => !task.completed).length,
    completedTasks: tasks.filter(task => task.completed).length
  }

  return (
    <div className="owner-dashboard">
      <div className="container">
        {/* Header */}
        <div className="owner-header">
          <div className="header-content">
            <h1>🏢 Owner Dashboard</h1>
            <p>Welcome back, {user?.name}! {user?.verified ? '✅' : '⏳'}</p>
            {!user.verified && (
              <div className="verification-banner">
                <span>Your account is pending admin verification</span>
                <button 
                  className="btn btn-warning"
                  onClick={() => setShowVerificationRequest(true)}
                >
                  📨 Request Verification
                </button>
              </div>
            )}
          </div>
          <div className="owner-code-banner">
            <strong>Your Owner Code:</strong> 
            <code>{user?.ownerCode}</code>
            <small>Share this code with employees for registration</small>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="dashboard-stats">
          <div className="stat-card" onClick={() => setActiveTab('employees')}>
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.totalEmployees}</h3>
              <p>Total Employees</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('employees')}>
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.verifiedEmployees}</h3>
              <p>Verified Employees</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('tasks')}>
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>{stats.pendingTasks}</h3>
              <p>Pending Tasks</p>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('tasks')}>
            <div className="stat-icon">🎯</div>
            <div className="stat-info">
              <h3>{stats.completedTasks}</h3>
              <p>Completed Tasks</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button className="action-btn primary" onClick={() => setShowAddEmployee(true)}>
            👥 Add Employee
          </button>
          <button className="action-btn secondary" onClick={() => setShowAssignTask(true)}>
            📋 Assign Task
          </button>
          <button className="action-btn secondary" onClick={() => setActiveTab('reports')}>
            📊 View Reports
          </button>
          {!user.verified && (
            <button className="action-btn warning" onClick={() => setShowVerificationRequest(true)}>
              🔵 Request Blue Tick
            </button>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="owner-tabs">
          <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('overview')}>📊 Overview</button>
          <button className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('employees')}>👥 Employees ({employees.length})</button>
          <button className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('tasks')}>📋 Tasks ({tasks.length})</button>
          <button className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('reports')}>📈 Reports</button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="overview-grid">
              <div className="recent-activities">
                <h3>Recent Activities</h3>
                {tasks.slice(0, 5).map(task => (
                  <div key={task.id} className="activity-item">
                    <span className="activity-icon">📋</span>
                    <div className="activity-info">
                      <strong>{task.title}</strong>
                      <span>Assigned to Employee #{task.employeeId}</span>
                    </div>
                    <span className={`status ${task.completed ? 'completed' : 'pending'}`}>
                      {task.completed ? '✅ Completed' : '⏳ Pending'}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="employee-stats">
                <h3>Employee Status</h3>
                {employees.map(employee => (
                  <div key={employee.id} className="employee-status-item">
                    <span>{employee.name}</span>
                    <span className={`status ${employee.verified ? 'verified' : 'pending'}`}>
                      {employee.verified ? '✅ Verified' : '⏳ Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Employees Tab */}
        {activeTab === 'employees' && (
          <div className="tab-content">
            <h2>👥 Your Employees</h2>
            {employees.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">👥</div>
                <h3>No employees yet</h3>
                <p>Add your first employee to get started</p>
                <button className="btn btn-primary" onClick={() => setShowAddEmployee(true)}>
                  👥 Add Employee
                </button>
              </div>
            ) : (
              <div className="employees-grid">
                {employees.map(employee => (
                  <div key={employee.id} className="employee-card">
                    <div className="employee-header">
                      <h3>{employee.name}</h3>
                      <span className={`verification-badge ${employee.verified ? 'verified' : 'pending'}`}>
                        {employee.verified ? '✅ Verified' : '⏳ Pending'}
                      </span>
                    </div>
                    <div className="employee-info">
                      <p><strong>Email:</strong> {employee.email}</p>
                      <p><strong>Phone:</strong> {employee.phone}</p>
                      <p><strong>Position:</strong> {employee.position}</p>
                      <p><strong>Joined:</strong> {new Date(employee.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="employee-actions">
                      {!employee.verified && (
                        <button className="btn btn-success" onClick={() => verifyEmployee(employee.id)}>
                          ✅ Verify Employee
                        </button>
                      )}
                      <button className="btn btn-secondary" onClick={() => {
                        setNewTask({...newTask, employeeId: employee.id})
                        setShowAssignTask(true)
                      }}>
                        📋 Assign Task
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="tab-content">
            <h2>📋 Work Assignments</h2>
            {tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No tasks assigned yet</h3>
                <p>Create your first work assignment</p>
                <button className="btn btn-primary" onClick={() => setShowAssignTask(true)}>
                  📋 Assign Task
                </button>
              </div>
            ) : (
              <div className="tasks-grid">
                {tasks.map(task => (
                  <div key={task.id} className="task-card">
                    <div className="task-header">
                      <h3>{task.title}</h3>
                      <span className={`priority ${task.priority}`}>{task.priority}</span>
                    </div>
                    <div className="task-info">
                      <p><strong>Description:</strong> {task.description}</p>
                      <p><strong>Location:</strong> {task.location}</p>
                      <p><strong>House Details:</strong> {task.houseDetails}</p>
                      <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
                      <p><strong>Status:</strong> 
                        <span className={`status ${task.completed ? 'completed' : 'pending'}`}>
                          {task.completed ? '✅ Completed' : '⏳ Pending'}
                        </span>
                      </p>
                    </div>
                    <div className="task-actions">
                      <button className="btn btn-secondary">👀 View Details</button>
                      {!task.completed && (
                        <button className="btn btn-warning">🔄 Update</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="tab-content">
            <h2>📈 Performance Reports</h2>
            <div className="reports-grid">
              <div className="report-card">
                <h3>Employee Performance</h3>
                <div className="report-stats">
                  <div className="stat">
                    <span className="number">{stats.verifiedEmployees}</span>
                    <span className="label">Active Employees</span>
                  </div>
                  <div className="stat">
                    <span className="number">{stats.completedTasks}</span>
                    <span className="label">Tasks Completed</span>
                  </div>
                  <div className="stat">
                    <span className="number">
                      {tasks.length > 0 ? Math.round((stats.completedTasks / tasks.length) * 100) : 0}%
                    </span>
                    <span className="label">Completion Rate</span>
                  </div>
                </div>
              </div>
              
              <div className="report-card">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  {tasks.slice(0, 3).map(task => (
                    <div key={task.id} className="activity-item">
                      <span>{task.title}</span>
                      <span className={`status ${task.completed ? 'completed' : 'pending'}`}>
                        {task.completed ? '✅' : '⏳'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      {showAddEmployee && (
        <div className="modal-overlay-fixed" onClick={(e) => e.target === e.currentTarget && setShowAddEmployee(false)}>
          <div className="modal-content-fixed">
            <div className="card">
              <div className="modal-header">
                <h2>👥 Add New Employee</h2>
                <button className="modal-close-btn" onClick={() => setShowAddEmployee(false)}>✕</button>
              </div>
              <form onSubmit={handleAddEmployee}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" value={newEmployee.name} 
                         onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" value={newEmployee.email} 
                         onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-input" value={newEmployee.password} 
                         onChange={(e) => setNewEmployee({...newEmployee, password: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-input" value={newEmployee.phone} 
                         onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Position</label>
                  <select className="form-select" value={newEmployee.position} 
                          onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})} required>
                    <option value="">Select Position</option>
                    <option value="Cleaner">Cleaner</option>
                    <option value="Security">Security Guard</option>
                    <option value="Maintenance">Maintenance Staff</option>
                    <option value="Supervisor">Supervisor</option>
                  </select>
                </div>
                <div className="owner-code-display">
                  <strong>Employee will register using your code:</strong>
                  <code>{user?.ownerCode}</code>
                </div>
                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                  👥 Register Employee
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Assign Task Modal */}
      {showAssignTask && (
        <div className="modal-overlay-fixed" onClick={(e) => e.target === e.currentTarget && setShowAssignTask(false)}>
          <div className="modal-content-fixed">
            <div className="card">
              <div className="modal-header">
                <h2>📋 Assign New Task</h2>
                <button className="modal-close-btn" onClick={() => setShowAssignTask(false)}>✕</button>
              </div>
              <form onSubmit={handleAssignTask}>
                <div className="form-group">
                  <label className="form-label">Task Title</label>
                  <input type="text" className="form-input" value={newTask.title} 
                         onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input" value={newTask.description} 
                            onChange={(e) => setNewTask({...newTask, description: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Assign to Employee</label>
                  <select className="form-select" value={newTask.employeeId} 
                          onChange={(e) => setNewTask({...newTask, employeeId: e.target.value})} required>
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name} - {emp.position}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input type="text" className="form-input" value={newTask.location} 
                         onChange={(e) => setNewTask({...newTask, location: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">House Details</label>
                  <textarea className="form-input" value={newTask.houseDetails} 
                            onChange={(e) => setNewTask({...newTask, houseDetails: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Deadline</label>
                  <input type="date" className="form-input" value={newTask.deadline} 
                         onChange={(e) => setNewTask({...newTask, deadline: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-select" value={newTask.priority} 
                          onChange={(e) => setNewTask({...newTask, priority: e.target.value})} required>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                  📋 Assign Task
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Verification Request Modal */}
      {showVerificationRequest && (
        <div className="modal-overlay-fixed" onClick={(e) => e.target === e.currentTarget && setShowVerificationRequest(false)}>
          <div className="modal-content-fixed">
            <div className="card">
              <div className="modal-header">
                <h2>🔵 Request Verification</h2>
                <button className="modal-close-btn" onClick={() => setShowVerificationRequest(false)}>✕</button>
              </div>
              <form onSubmit={handleVerificationRequest}>
                <div className="form-group">
                  <label className="form-label">Request Type</label>
                  <select className="form-select" value={verificationRequest.type} 
                          onChange={(e) => setVerificationRequest({...verificationRequest, type: e.target.value})} required>
                    <option value="feature_access">Feature Access</option>
                    <option value="account_verification">Account Verification</option>
                    <option value="priority_support">Priority Support</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input" value={verificationRequest.description} 
                            onChange={(e) => setVerificationRequest({...verificationRequest, description: e.target.value})} 
                            placeholder="Explain why you need verification..." required />
                </div>
                <div className="form-group">
                  <label className="form-label">Urgency</label>
                  <select className="form-select" value={verificationRequest.urgency} 
                          onChange={(e) => setVerificationRequest({...verificationRequest, urgency: e.target.value})} required>
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                  📨 Send Request to Admin
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default OwnerDashboard
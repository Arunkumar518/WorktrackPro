import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  getVerifiedOwnersCount, 
  getActiveEmployeesCount, 
  getHouseOwnersCount,
  getCompletedTasksCount,
  setupRealTimeStats 
} from '../../firebase/services'
import '../../styles/landing.css'

const LandingPage = ({ onAdminLogin, onOwnerLogin, onEmployeeLogin, onHouseOwnerLogin }) => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    owners: 0,
    employees: 0,
    houseOwners: 0,
    tasks: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRealTimeStats()
    
    // Set up real-time listener for Firestore changes
    const unsubscribe = setupRealTimeStats(loadRealTimeStats)
    
    return () => {
      if (unsubscribe) unsubscribe()
    }
  }, [])

  const loadRealTimeStats = async () => {
    try {
      const [ownersCount, employeesCount, houseOwnersCount, tasksCount] = await Promise.all([
        getVerifiedOwnersCount(),
        getActiveEmployeesCount(),
        getHouseOwnersCount(),
        getCompletedTasksCount()
      ])

      setStats({
        owners: ownersCount,
        employees: employeesCount,
        houseOwners: houseOwnersCount,
        tasks: tasksCount
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: '👑',
      title: 'Admin Control',
      description: 'Complete system oversight and user management',
      color: '#8B5CF6'
    },
    {
      icon: '🏢',
      title: 'Owner Management',
      description: 'Manage workforce and assign tasks efficiently',
      color: '#3B82F6'
    },
    {
      icon: '👷',
      title: 'Employee Tracking',
      description: 'Track work progress and attendance',
      color: '#10B981'
    },
    {
      icon: '🔐',
      title: 'Secure Verification',
      description: 'Admin verifies owners, owners verify employees',
      color: '#F59E0B'
    },
    {
      icon: '📋',
      title: 'Work Assignment',
      description: 'Assign tasks with location and house details',
      color: '#EF4444'
    },
    {
      icon: '📸',
      title: 'Work Proof',
      description: 'Employees upload photos of completed work',
      color: '#06B6D4'
    },
    {
      icon: '⭐',
      title: 'Feedback System',
      description: 'House owners provide ratings and feedback',
      color: '#84CC16'
    },
    {
      icon: '📍',
      title: 'Real-time Tracking',
      description: 'Live location tracking of work progress',
      color: '#F97316'
    },
    {
      icon: '📊',
      title: 'Reports & Analytics',
      description: 'Generate reports and track performance',
      color: '#8B5CF6'
    }
  ]

  const roles = [
    {
      icon: '👑',
      title: 'Admin',
      description: 'System administrator with full control',
      action: () => onAdminLogin(),
      color: '#8B5CF6'
    },
    {
      icon: '🏢',
      title: 'Owner',
      description: 'Business owner managing employees',
      action: () => onOwnerLogin(),
      color: '#3B82F6'
    },
    {
      icon: '👷',
      title: 'Employee',
      description: 'Field worker completing assigned tasks',
      action: () => onEmployeeLogin(),
      color: '#10B981'
    },
    {
      icon: '🏠',
      title: 'House Owner',
      description: 'Property owner monitoring work quality',
      action: () => onHouseOwnerLogin(),
      color: '#F59E0B'
    }
  ]

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            WorkTrackPro
          </h1>
          <p className="hero-subtitle">
            Complete Workforce Management Solution - Track, Assign, and Monitor Work in Real-time
          </p>
          <div className="cta-buttons">
            <button 
              className="cta-btn primary"
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            >
              <span>🚀</span>
              Explore Features
            </button>
            <button 
              className="cta-btn secondary"
              onClick={() => document.getElementById('roles').scrollIntoView({ behavior: 'smooth' })}
            >
              <span>👥</span>
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid - 3x3 */}
      <section id="features" className="features-section">
        <div className="container">
          <h2 className="section-title">What WorkTrackPro Does</h2>
          <p className="section-subtitle">
            A comprehensive solution for managing your workforce, tracking work progress, and ensuring quality control
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{ borderTopColor: feature.color }}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section id="roles" className="roles-section">
        <div className="container">
          <h2 className="section-title">Get Started</h2>
          <p className="section-subtitle">
            Choose your role to begin your journey with WorkTrackPro
          </p>
          <div className="roles-grid">
            {roles.map((role, index) => (
              <div 
                key={index} 
                className="role-card"
                style={{ borderColor: role.color }}
              >
                <div className="role-icon" style={{ color: role.color }}>
                  {role.icon}
                </div>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <button 
                  className="role-btn"
                  onClick={role.action}
                  style={{ backgroundColor: role.color }}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Live Statistics</h2>
          <p className="section-subtitle">
            Real-time data from Firebase Firestore - Updates instantly
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">🏢</div>
              <div className="stat-number">
                {loading ? '...' : stats.owners}
              </div>
              <div className="stat-label">Verified Owners</div>
              <div className="stat-trend">🔥 Live Firebase Data</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">👷</div>
              <div className="stat-number">
                {loading ? '...' : stats.employees}
              </div>
              <div className="stat-label">Active Employees</div>
              <div className="stat-trend">🔥 Live Firebase Data</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🏠</div>
              <div className="stat-number">
                {loading ? '...' : stats.houseOwners}
              </div>
              <div className="stat-label">House Owners</div>
              <div className="stat-trend">🔥 Live Firebase Data</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">✅</div>
              <div className="stat-number">
                {loading ? '...' : stats.tasks}
              </div>
              <div className="stat-label">Tasks Completed</div>
              <div className="stat-trend">🔥 Live Firebase Data</div>
            </div>
          </div>
          <div className="firebase-status">
            <div className="status-indicator">
              <div className="status-dot online"></div>
              <span>Firebase Connected - Real-time Updates Active</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
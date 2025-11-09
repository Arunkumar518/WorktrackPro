import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ 
  darkMode, 
  toggleDarkMode, 
  user, 
  onLogout, 
  onAdminLogin, 
  onOwnerLogin, 
  onEmployeeLogin, 
  onHouseOwnerLogin 
}) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()

  const handleProfileClick = () => {
    if (user) {
      setShowDropdown(!showDropdown)
    } else {
      setShowDropdown(!showDropdown)
    }
  }

  const handleLogout = () => {
    onLogout()
    setShowDropdown(false)
    navigate('/')
  }

  const getDashboardLink = () => {
    switch (user?.role) {
      case 'admin': return '/admin/dashboard'
      case 'owner': return '/owner/dashboard'
      case 'employee': return '/employee/dashboard'
      case 'houseowner': return '/houseowner/dashboard'
      default: return '/'
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <div className="logo-icon">🏢</div>
          <span>WorkTrackPro</span>
        </Link>

        {/* Navigation Items */}
        <div className="nav-items">
          {/* Theme Toggle */}
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Profile Dropdown */}
          <div className="profile-dropdown">
            <button className="profile-btn" onClick={handleProfileClick}>
              <div className="profile-avatar">
                {user ? user.name?.charAt(0).toUpperCase() : '👤'}
              </div>
              <span>{user ? user.name : 'Profile'}</span>
              <span className={`dropdown-arrow ${showDropdown ? 'open' : ''}`}>▼</span>
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                {user ? (
                  <>
                    <Link 
                      to={getDashboardLink()} 
                      className="dropdown-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      Dashboard
                    </Link>
                    <button 
                      className="dropdown-item logout-btn"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        onAdminLogin()
                        setShowDropdown(false)
                      }}
                    >
                      Admin Login
                    </button>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        onOwnerLogin()
                        setShowDropdown(false)
                      }}
                    >
                      Owner Login
                    </button>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        onEmployeeLogin()
                        setShowDropdown(false)
                      }}
                    >
                      Employee Login
                    </button>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        onHouseOwnerLogin()
                        setShowDropdown(false)
                      }}
                    >
                      House Owner Login
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Close dropdown when clicking outside */}
      {showDropdown && (
        <div 
          className="dropdown-overlay" 
          onClick={() => setShowDropdown(false)}
        />
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
          z-index: 100;
          backdrop-filter: blur(10px);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--text-primary);
          font-weight: 700;
          font-size: 20px;
        }

        .logo-icon {
          font-size: 24px;
        }

        .nav-items {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .theme-toggle {
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .theme-toggle:hover {
          background: var(--bg-secondary);
        }

        .profile-dropdown {
          position: relative;
        }

        .profile-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: 1px solid var(--border-color);
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }

        .profile-btn:hover {
          background: var(--bg-secondary);
        }

        .profile-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 14px;
        }

        .dropdown-arrow {
          font-size: 10px;
          transition: transform 0.3s ease;
        }

        .dropdown-arrow.open {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 8px;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          box-shadow: var(--shadow);
          min-width: 200px;
          z-index: 101;
        }

        .dropdown-item {
          display: block;
          width: 100%;
          padding: 12px 16px;
          background: none;
          border: none;
          text-align: left;
          text-decoration: none;
          color: var(--text-primary);
          cursor: pointer;
          transition: background 0.3s ease;
          border-bottom: 1px solid var(--border-color);
        }

        .dropdown-item:last-child {
          border-bottom: none;
        }

        .dropdown-item:hover {
          background: var(--bg-secondary);
        }

        .logout-btn {
          color: var(--error-color);
        }

        .dropdown-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 99;
        }

        @media (max-width: 768px) {
          .nav-container {
            padding: 0 16px;
          }
          
          .profile-btn span:not(.profile-avatar) {
            display: none;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
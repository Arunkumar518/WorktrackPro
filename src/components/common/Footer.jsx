import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>WorkTrackPro</h3>
            <p>Real-time workforce management system</p>
            <div className="footer-meta">
              <span>v1.0.0</span>
              <span>•</span>
              <span>Live Data</span>
              <span>•</span>
              <span>Real-time Updates</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} WorkTrackPro. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          margin-top: auto;
          padding: 30px 0 20px;
        }

        .footer-content {
          text-align: center;
          margin-bottom: 20px;
        }

        .footer-info h3 {
          color: var(--primary-color);
          margin-bottom: 10px;
          font-size: 1.5rem;
        }

        .footer-info p {
          color: var(--text-secondary);
          margin-bottom: 15px;
        }

        .footer-meta {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          text-align: center;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .footer-meta {
            flex-direction: column;
            gap: 5px;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer
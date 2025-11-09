import React from 'react'

const Modal = ({ children, onClose }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      <div 
        className="modal-content"
        style={{
          background: 'var(--bg-primary)',
          borderRadius: '12px',
          padding: '0',
          maxWidth: '400px',
          width: '90%',
          position: 'relative'
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default Modal
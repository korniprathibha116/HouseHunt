import React, { createContext, useState, useCallback } from 'react'

const ToastContext = createContext()

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info', timeout = 4000) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), timeout)
  }, [])

  const removeToast = (id) => setToasts((t) => t.filter(x => x.id !== id))

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 2000 }}>
        {toasts.map(t => (
          <div key={t.id} className={`alert alert-${t.type} shadow-sm`} role="alert" style={{ minWidth: 240, marginBottom:8 }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>{t.message}</div>
              <button className="btn btn-sm btn-light ms-2" onClick={() => removeToast(t.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastContext

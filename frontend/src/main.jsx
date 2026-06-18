import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import './styles/theme.css'
import { ToastProvider } from './context/ToastContext'

// Apply saved theme early to avoid flash
try {
  const t = localStorage.getItem('theme') || 'light'
  if (t === 'dark') document.documentElement.classList.add('theme-dark')
  else document.documentElement.classList.remove('theme-dark')
} catch (e) {}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <App />
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

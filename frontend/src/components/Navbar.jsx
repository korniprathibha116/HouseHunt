import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const nav = useNavigate()
  const handleLogout = () => { logout(); nav('/') }
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('theme-dark')
    } else {
      document.documentElement.classList.remove('theme-dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  return (
    <nav className="navbar navbar-expand-lg shadow-sm" style={{background: 'transparent'}}>
      <div className="container">
        <Link className="navbar-brand" to="/">HouseHunt</Link>
        <div className="d-flex align-items-center">
          <button
            className="btn btn-sm btn-outline-secondary me-2 theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
                <path d="M8 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>
                <path d="M8 0a.5.5 0 0 1 .5.5V2a.5.5 0 0 1-1 0V.5A.5.5 0 0 1 8 0zm0 14a.5.5 0 0 1 .5.5V16a.5.5 0 0 1-1 0v-1.5A.5.5 0 0 1 8 14zM2.343 2.343a.5.5 0 0 1 .707 0L4.04 3.333a.5.5 0 1 1-.707.707L2.343 3.05a.5.5 0 0 1 0-.707zM11.96 12.667a.5.5 0 0 1 .707 0l.99.99a.5.5 0 1 1-.707.707l-.99-.99a.5.5 0 0 1 0-.707zM0 8a.5.5 0 0 1 .5-.5H2a.5.5 0 0 1 0 1H.5A.5.5 0 0 1 0 8zm14 0a.5.5 0 0 1 .5-.5H16a.5.5 0 0 1 0 1h-1.5A.5.5 0 0 1 14 8zM2.343 13.657a.5.5 0 0 1 0-.707l.99-.99a.5.5 0 1 1 .707.707l-.99.99a.5.5 0 0 1-.707 0zM11.96 3.333a.5.5 0 0 1 0-.707l.99-.99a.5.5 0 1 1 .707.707l-.99.99a.5.5 0 0 1-.707 0z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
                <path d="M6 0a6 6 0 1 0 9.546 4.09A7 7 0 0 1 6 0z"/>
              </svg>
            )}
          </button>
        </div>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/properties">Properties</Link></li>
            {user ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/my-bookings">My Bookings</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/my-properties">My Properties</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/wishlist">Wishlist</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
                {user.role === 'admin' && <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>}
                <li className="nav-item"><button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

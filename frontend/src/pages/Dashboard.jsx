import React, { useContext, useEffect, useState } from 'react'
import AuthContext from '../context/AuthContext'
import { myBookings } from '../services/bookingService'
import '../styles/dashboard.css'

const Dashboard = () => {
  const { user } = useContext(AuthContext)
  const [bookings, setBookings] = useState([])

  useEffect(()=>{ (async()=>{ const b = await myBookings(); setBookings(b.data || []) })() }, [])

  const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm.078-10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM5.5 0a.5.5 0 0 1 0 1h-2A1.5 1.5 0 0 0 2 2.5v11A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 12.5 1h-2a.5.5 0 0 1 0-1h2A2.5 2.5 0 0 1 15 2.5v11a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 13.5v-11A2.5 2.5 0 0 1 3.5 0h2Z"/>
    </svg>
  )

  const BookingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
    </svg>
  )

  return (
    <div className="container mt-4">
      <div className="dashboard-header mb-5">
        <h1>My Dashboard</h1>
        <p className="text-muted">Welcome back!</p>
      </div>

      <div className="row mb-5 g-3">
        <div className="col-md-6 col-lg-3">
          <div className="profile-card">
            <div className="profile-icon"><UserIcon /></div>
            <div className="profile-content">
              <div className="profile-label">Name</div>
              <div className="profile-value">{user?.name}</div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="profile-card">
            <div className="profile-icon"><UserIcon /></div>
            <div className="profile-content">
              <div className="profile-label">Email</div>
              <div className="profile-value text-truncate">{user?.email}</div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="profile-card">
            <div className="profile-icon"><BookingsIcon /></div>
            <div className="profile-content">
              <div className="profile-label">Total Bookings</div>
              <div className="profile-value">{bookings.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="booking-section">
        <h3 className="mb-4">
          <BookingsIcon className="me-2" style={{width:28, height:28, display:'inline'}} />
          My Bookings
        </h3>
        {bookings.length === 0 ? (
          <div className="empty-state">
            <p className="text-muted">No bookings yet. Start exploring properties!</p>
          </div>
        ) : (
          <div className="row g-3">
            {bookings.map(b=> (
              <div key={b._id} className="col-md-6 col-lg-4">
                <div className="booking-card">
                  <div className="booking-header">
                    <h5>{b.propertyId?.title}</h5>
                    <span className={`badge booking-status-${b.bookingStatus}`}>{b.bookingStatus}</span>
                  </div>
                  <p className="text-muted small mb-2">₹{b.propertyId?.price}</p>
                  <p className="booking-date">Booked on: {new Date(b.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

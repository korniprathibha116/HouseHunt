import React, { useEffect, useState } from 'react'
import { getAllBookings } from '../services/adminService'

const AdminBookings = () => {
  const [bookings, setBookings] = useState([])

  const fetch = async () => { const res = await getAllBookings(); setBookings(res.data) }
  useEffect(()=>{ fetch() }, [])

  return (
    <div>
      <h3>Bookings</h3>
      <ul className="list-group">
        {bookings.map(b=> (
          <li key={b._id} className="list-group-item">
            {b.userId?.name} booked {b.propertyId?.title} — {new Date(b.bookingDate).toLocaleString()} — {b.bookingStatus}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AdminBookings

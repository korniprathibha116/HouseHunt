import api from './api'

export const createBooking = (data) => api.post('/bookings', data)
export const myBookings = () => api.get('/bookings/my')
export const allBookings = () => api.get('/bookings')
export const updateBookingStatus = (id, data) => api.patch(`/bookings/${id}/status`, data)
export const deleteBooking = (id) => api.delete(`/bookings/${id}`)
export const payBooking = (id, data) => api.patch(`/bookings/${id}/pay`, data)

import api from './api'

export const getUsers = () => api.get('/admin/users')
export const deleteUser = (id) => api.delete(`/admin/users/${id}`)
export const getAllProperties = () => api.get('/admin/properties')
export const approveProperty = (id) => api.put(`/admin/properties/${id}/approve`)
export const rejectProperty = (id) => api.put(`/admin/properties/${id}/reject`)
export const deletePropertyAdmin = (id) => api.delete(`/admin/properties/${id}`)

export const getAllBookings = () => api.get('/bookings')
export const updateBooking = (id, data) => api.put(`/bookings/${id}`, data)

import api from './api'

export const listProperties = (params) => api.get('/properties', { params })
export const getProperty = (id) => api.get(`/properties/${id}`)
export const addProperty = (data) => api.post('/properties', data)
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data)
export const deleteProperty = (id) => api.delete(`/properties/${id}`)
export const addReview = (data) => api.post('/reviews', data)
export const getReviews = (propertyId) => api.get(`/reviews/${propertyId}`)

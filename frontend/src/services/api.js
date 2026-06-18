import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })

// simple interceptor for logging
api.interceptors.request.use((config) => {
  // could add spinner or logging here
  return config
}, (err) => Promise.reject(err))

export default api

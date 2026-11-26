import axios from 'axios'

export const TOKEN_KEY = 'token'

// Rutas de autenticación: son públicas y no llevan token.
export const LOGIN_PATH = '/auth/login'
export const REGISTER_PATH = '/auth/register'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  const isPublic = config.url === LOGIN_PATH || config.url === REGISTER_PATH
  if (token && !isPublic) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api

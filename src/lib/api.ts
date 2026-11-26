import axios from 'axios'

export const TOKEN_KEY = 'token'
export const SESSION_EXPIRED_EVENT = 'session-expired'
export const LOGIN_PATH = '/auth/login'
export const REGISTER_PATH = '/auth/register'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
})

function isPublicPath(url?: string): boolean {
  return url === LOGIN_PATH || url === REGISTER_PATH
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token && !isPublicPath(config.url)) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !isPublicPath(error.config?.url)
    ) {
      const token = localStorage.getItem(TOKEN_KEY)
      if (token && error.config?.headers.Authorization === `Bearer ${token}`) {
        localStorage.removeItem(TOKEN_KEY)
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
      }
    }
    return Promise.reject(error)
  },
)

export default api

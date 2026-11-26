import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SESSION_EXPIRED_EVENT, TOKEN_KEY } from '../lib/api'
import { AuthContext } from '../lib/authContext'
import { loginUser } from '../lib/authService'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  useEffect(() => {
    const sync = () => setToken(localStorage.getItem(TOKEN_KEY))
    window.addEventListener('storage', sync)
    window.addEventListener(SESSION_EXPIRED_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(SESSION_EXPIRED_EVENT, sync)
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const newToken = await loginUser({ email, password })
    localStorage.setItem(TOKEN_KEY, newToken)
    setToken(newToken)
  }, [])
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }, [])
  const value = useMemo(
    () => ({ isAuthenticated: Boolean(token), login, logout }),
    [token, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

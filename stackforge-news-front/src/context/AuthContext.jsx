import { createContext, useContext, useState } from 'react'
import { authApi } from '../api/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('sf_token'))
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('sf_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const saveSession = (authData) => {
    localStorage.setItem('sf_token', authData.token)
    const profile = {
      email: authData.email,
      fullName: authData.fullName,
      role: authData.role,
      preferredEditionId: authData.preferredEditionId,
    }
    localStorage.setItem('sf_user', JSON.stringify(profile))
    setToken(authData.token)
    setUser(profile)
    return profile
  }

  const login = async (credentials) => {
    const res = await authApi.login(credentials)
    return saveSession(res)
  }

  const register = async (payload) => {
    const res = await authApi.register(payload)
    return saveSession(res)
  }

  const logout = () => {
    localStorage.removeItem('sf_token')
    localStorage.removeItem('sf_user')
    setToken(null)
    setUser(null)
  }

  const isAuthenticated = Boolean(token && user)
  const isAdminOrEditor = user?.role === 'ADMIN' || user?.role === 'EDITOR'

  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, isAdminOrEditor, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
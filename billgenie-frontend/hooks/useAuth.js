import { useState, useEffect, createContext, useContext } from 'react'
import api from '../lib/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('authToken')
      if (token) {
        const response = await api.get('/auth/me')
        setUser(response.data.user)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('authToken')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (phone, otp) => {
    const response = await api.post('/auth/login', { phone, otp })
    const { token, user: userData } = response.data
    localStorage.setItem('authToken', token)
    setUser(userData)
    return userData
  }

  const signup = async (businessData) => {
    const response = await api.post('/auth/signup', businessData)
    const { token, user: userData } = response.data
    localStorage.setItem('authToken', token)
    setUser(userData)
    return userData
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('focuswave_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Mock authentication
    const mockUser = {
      userId: Date.now().toString(),
      username: email.split('@')[0],
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
    }
    
    setUser(mockUser)
    localStorage.setItem('focuswave_user', JSON.stringify(mockUser))
    return Promise.resolve(mockUser)
  }

  const signup = (email, password, username) => {
    // Mock registration
    const mockUser = {
      userId: Date.now().toString(),
      username,
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
    }
    
    setUser(mockUser)
    localStorage.setItem('focuswave_user', JSON.stringify(mockUser))
    return Promise.resolve(mockUser)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('focuswave_user')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
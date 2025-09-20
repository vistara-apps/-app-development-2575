import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Waves, Play, Timer, Users } from 'lucide-react'

export default function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, signup } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (isLogin) {
        await login(email, password)
      } else {
        await signup(email, password, username)
      }
    } catch (error) {
      console.error('Authentication error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen gradient-bg flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <Waves className="w-16 h-16 text-accent mx-auto mb-4" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              FocusWave
            </h1>
            <p className="text-xl text-gray-400 mt-2">
              Ride the wave of focus with adaptive soundscapes
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 mt-12">
            <div className="flex items-center space-x-3">
              <Play className="w-6 h-6 text-accent" />
              <span className="text-gray-300">AI-Powered Adaptive Soundscapes</span>
            </div>
            <div className="flex items-center space-x-3">
              <Timer className="w-6 h-6 text-accent" />
              <span className="text-gray-300">Personalized Focus Sessions</span>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="w-6 h-6 text-accent" />
              <span className="text-gray-300">Shared Focus Rooms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="glass-card rounded-lg p-8">
            <div className="text-center mb-8 lg:hidden">
              <Waves className="w-12 h-12 text-accent mx-auto mb-4" />
              <h1 className="text-2xl font-bold">FocusWave</h1>
            </div>

            <h2 className="text-2xl font-semibold text-center mb-6">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Enter your username"
                    required={!isLogin}
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-accent hover:underline"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
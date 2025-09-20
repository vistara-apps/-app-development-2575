import React, { useState, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { Play, Pause, Square, RotateCcw } from 'lucide-react'

export default function SessionTimer() {
  const { currentSession, endSession, pauseSession, resumeSession } = useApp()
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)

  useEffect(() => {
    if (!currentSession) return

    const startTime = new Date(currentSession.startTime).getTime()
    const duration = currentSession.duration * 1000 // Convert to milliseconds
    setTotalTime(duration)

    const interval = setInterval(() => {
      const now = Date.now()
      const elapsed = now - startTime
      const remaining = Math.max(0, duration - elapsed)
      
      setTimeLeft(remaining)

      if (remaining <= 0 && currentSession.status === 'active') {
        endSession()
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [currentSession, endSession])

  if (!currentSession) return null

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0

  return (
    <div className="text-center space-y-6">
      {/* Timer Display */}
      <div className="relative">
        <div className="w-48 h-48 mx-auto relative">
          <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              strokeWidth="8"
              stroke="rgba(255,255,255,0.1)"
              fill="transparent"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              strokeWidth="8"
              stroke="url(#gradient)"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(160, 70%, 45%)" />
                <stop offset="100%" stopColor="hsl(210, 70%, 50%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold">{formatTime(timeLeft)}</div>
              <div className="text-sm text-gray-400 capitalize">{currentSession.type}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        {currentSession.status === 'active' ? (
          <button
            onClick={pauseSession}
            className="glass-card p-3 rounded-full hover:bg-white/10 transition-colors"
          >
            <Pause className="w-6 h-6" />
          </button>
        ) : (
          <button
            onClick={resumeSession}
            className="glass-card p-3 rounded-full hover:bg-white/10 transition-colors"
          >
            <Play className="w-6 h-6" />
          </button>
        )}
        
        <button
          onClick={endSession}
          className="glass-card p-3 rounded-full hover:bg-white/10 transition-colors text-red-400"
        >
          <Square className="w-6 h-6" />
        </button>
      </div>

      {/* Session Info */}
      <div className="text-sm text-gray-400">
        <p>Started at {new Date(currentSession.startTime).toLocaleTimeString()}</p>
        <p className="capitalize">Status: {currentSession.status}</p>
      </div>
    </div>
  )
}
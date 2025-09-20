import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Play, Timer, Users, TrendingUp } from 'lucide-react'
import SessionTimer from './SessionTimer'

export default function Dashboard() {
  const { 
    currentSession, 
    focusSessions, 
    sharedRooms, 
    soundscapes, 
    startSession,
    setCurrentView 
  } = useApp()

  const completedSessions = focusSessions.filter(s => s.status === 'completed').length
  const totalFocusTime = focusSessions
    .filter(s => s.status === 'completed')
    .reduce((total, s) => total + s.duration, 0)

  const quickStartSession = (duration, type) => {
    const defaultSoundscape = soundscapes[0]
    startSession(duration, type, defaultSoundscape.soundscapeId)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Active Session */}
      {currentSession && (
        <div className="glass-card rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Timer className="w-5 h-5 mr-2 text-accent" />
            Active Session
          </h2>
          <SessionTimer />
        </div>
      )}

      {/* Quick Actions */}
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Start</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => quickStartSession(25, 'pomodoro')}
            className="btn-primary p-4 rounded-lg text-center transition-all hover:scale-105"
            disabled={!!currentSession}
          >
            <Timer className="w-6 h-6 mx-auto mb-2" />
            <div className="font-medium">Pomodoro</div>
            <div className="text-sm opacity-80">25 minutes</div>
          </button>
          
          <button
            onClick={() => quickStartSession(15, 'short')}
            className="btn-primary p-4 rounded-lg text-center transition-all hover:scale-105"
            disabled={!!currentSession}
          >
            <Timer className="w-6 h-6 mx-auto mb-2" />
            <div className="font-medium">Short Focus</div>
            <div className="text-sm opacity-80">15 minutes</div>
          </button>
          
          <button
            onClick={() => quickStartSession(45, 'deep')}
            className="btn-primary p-4 rounded-lg text-center transition-all hover:scale-105"
            disabled={!!currentSession}
          >
            <Timer className="w-6 h-6 mx-auto mb-2" />
            <div className="font-medium">Deep Work</div>
            <div className="text-sm opacity-80">45 minutes</div>
          </button>
          
          <button
            onClick={() => setCurrentView('soundscapes')}
            className="glass-card border border-white/20 p-4 rounded-lg text-center transition-all hover:scale-105 hover:border-accent/50"
          >
            <Play className="w-6 h-6 mx-auto mb-2 text-accent" />
            <div className="font-medium">Browse</div>
            <div className="text-sm text-gray-400">Soundscapes</div>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Sessions Today</p>
              <p className="text-2xl font-bold">{completedSessions}</p>
            </div>
            <Timer className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Focus Time</p>
              <p className="text-2xl font-bold">{Math.round(totalFocusTime / 60)}m</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Rooms</p>
              <p className="text-2xl font-bold">{sharedRooms.length}</p>
            </div>
            <Users className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Soundscapes</p>
              <p className="text-2xl font-bold">{soundscapes.length}</p>
            </div>
            <Play className="w-8 h-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      {focusSessions.length > 0 && (
        <div className="glass-card rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Sessions</h2>
          <div className="space-y-3">
            {focusSessions.slice(-5).reverse().map((session) => (
              <div key={session.sessionId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="font-medium capitalize">{session.type} Session</div>
                  <div className="text-sm text-gray-400">
                    {new Date(session.startTime).toLocaleDateString()} at{' '}
                    {new Date(session.startTime).toLocaleTimeString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{Math.round(session.duration / 60)} min</div>
                  <div className={`text-sm ${
                    session.status === 'completed' ? 'text-green-400' : 
                    session.status === 'active' ? 'text-accent' : 'text-yellow-400'
                  }`}>
                    {session.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
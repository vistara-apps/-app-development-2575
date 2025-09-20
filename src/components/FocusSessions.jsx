import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Timer, Play, Settings, Calendar, Clock } from 'lucide-react'

export default function FocusSessions() {
  const { focusSessions, soundscapes, startSession, currentSession } = useApp()
  const [showNewSession, setShowNewSession] = useState(false)
  const [sessionDuration, setSessionDuration] = useState(25)
  const [sessionType, setSessionType] = useState('pomodoro')
  const [selectedSoundscape, setSelectedSoundscape] = useState(soundscapes[0]?.soundscapeId || '')

  const handleCreateSession = () => {
    if (!currentSession) {
      startSession(sessionDuration, sessionType, selectedSoundscape)
      setShowNewSession(false)
    }
  }

  const sessionTypes = [
    { id: 'pomodoro', name: 'Pomodoro', duration: 25, description: 'Classic 25-minute focus session' },
    { id: 'short', name: 'Short Focus', duration: 15, description: 'Quick 15-minute focus burst' },
    { id: 'deep', name: 'Deep Work', duration: 45, description: 'Extended 45-minute deep work' },
    { id: 'custom', name: 'Custom', duration: sessionDuration, description: 'Set your own duration' }
  ]

  const completedSessions = focusSessions.filter(s => s.status === 'completed')
  const totalFocusTime = completedSessions.reduce((total, s) => total + s.duration, 0)

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Focus Sessions</h1>
          <p className="text-gray-400">Manage your productivity sessions and track progress</p>
        </div>
        
        <button
          onClick={() => setShowNewSession(true)}
          disabled={!!currentSession}
          className="btn-primary px-6 py-2 rounded-lg flex items-center space-x-2 disabled:opacity-50"
        >
          <Timer className="w-4 h-4" />
          <span>New Session</span>
        </button>
      </div>

      {/* Session Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Timer className="w-6 h-6 text-accent" />
            <h3 className="font-semibold">Total Sessions</h3>
          </div>
          <p className="text-2xl font-bold">{completedSessions.length}</p>
        </div>

        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-6 h-6 text-accent" />
            <h3 className="font-semibold">Focus Time</h3>
          </div>
          <p className="text-2xl font-bold">{Math.round(totalFocusTime / 3600)} hours</p>
        </div>

        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Calendar className="w-6 h-6 text-accent" />
            <h3 className="font-semibold">This Week</h3>
          </div>
          <p className="text-2xl font-bold">{completedSessions.filter(s => {
            const sessionDate = new Date(s.startTime)
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
            return sessionDate > weekAgo
          }).length}</p>
        </div>
      </div>

      {/* New Session Modal */}
      {showNewSession && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Create New Session</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Session Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {sessionTypes.map(type => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSessionType(type.id)
                        if (type.id !== 'custom') {
                          setSessionDuration(type.duration)
                        }
                      }}
                      className={`p-3 rounded-lg text-left transition-colors ${
                        sessionType === type.id
                          ? 'bg-accent/20 border border-accent'
                          : 'bg-white/5 border border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="font-medium">{type.name}</div>
                      <div className="text-xs text-gray-400">{type.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {sessionType === 'custom' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
                  <input
                    type="number"
                    value={sessionDuration}
                    onChange={(e) => setSessionDuration(parseInt(e.target.value) || 25)}
                    min="1"
                    max="120"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Soundscape</label>
                <select
                  value={selectedSoundscape}
                  onChange={(e) => setSelectedSoundscape(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {soundscapes.map(soundscape => (
                    <option key={soundscape.soundscapeId} value={soundscape.soundscapeId}>
                      {soundscape.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowNewSession(false)}
                className="flex-1 glass-card py-2 px-4 rounded-lg hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSession}
                className="flex-1 btn-primary py-2 px-4 rounded-lg"
              >
                Start Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Session History */}
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Session History</h2>
        
        {focusSessions.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Timer className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No sessions yet. Start your first focus session!</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {focusSessions.slice().reverse().map((session) => (
              <div key={session.sessionId} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    session.status === 'completed' ? 'bg-green-400' :
                    session.status === 'active' ? 'bg-accent' : 'bg-yellow-400'
                  }`} />
                  <div>
                    <div className="font-medium capitalize">{session.type} Session</div>
                    <div className="text-sm text-gray-400">
                      {new Date(session.startTime).toLocaleDateString()} at{' '}
                      {new Date(session.startTime).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-medium">{Math.round(session.duration / 60)} min</div>
                  <div className={`text-sm capitalize ${
                    session.status === 'completed' ? 'text-green-400' : 
                    session.status === 'active' ? 'text-accent' : 'text-yellow-400'
                  }`}>
                    {session.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentSession, setCurrentSession] = useState(null)
  const [soundscapes, setSoundscapes] = useState([
    {
      soundscapeId: '1',
      name: 'Forest Rain',
      description: 'Gentle rainfall with forest ambience',
      audioUrl: '/audio/forest-rain.mp3',
      isAdaptive: true,
      tags: ['nature', 'rain', 'forest']
    },
    {
      soundscapeId: '2',
      name: 'Ocean Waves',
      description: 'Calming ocean waves and seabirds',
      audioUrl: '/audio/ocean-waves.mp3',
      isAdaptive: true,
      tags: ['nature', 'ocean', 'waves']
    },
    {
      soundscapeId: '3',
      name: 'Cafe Ambience',
      description: 'Cozy coffee shop atmosphere',
      audioUrl: '/audio/cafe-ambience.mp3',
      isAdaptive: false,
      tags: ['ambient', 'cafe', 'social']
    },
    {
      soundscapeId: '4',
      name: 'Lo-Fi Beats',
      description: 'Relaxing lo-fi hip hop beats',
      audioUrl: '/audio/lofi-beats.mp3',
      isAdaptive: true,
      tags: ['music', 'lofi', 'beats']
    }
  ])
  const [focusSessions, setFocusSessions] = useState([])
  const [sharedRooms, setSharedRooms] = useState([])
  const [currentSoundscape, setCurrentSoundscape] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  // Load saved data on initialization
  useEffect(() => {
    const savedSessions = localStorage.getItem('focuswave_sessions')
    if (savedSessions) {
      setFocusSessions(JSON.parse(savedSessions))
    }

    const savedRooms = localStorage.getItem('focuswave_rooms')
    if (savedRooms) {
      setSharedRooms(JSON.parse(savedRooms))
    }
  }, [])

  // Save sessions to localStorage
  useEffect(() => {
    localStorage.setItem('focuswave_sessions', JSON.stringify(focusSessions))
  }, [focusSessions])

  // Save rooms to localStorage
  useEffect(() => {
    localStorage.setItem('focuswave_rooms', JSON.stringify(sharedRooms))
  }, [sharedRooms])

  const startSession = (duration, type, soundscapeId) => {
    const session = {
      sessionId: Date.now().toString(),
      startTime: new Date().toISOString(),
      duration: duration * 60, // Convert to seconds
      type,
      status: 'active',
      soundscapeId,
      linkedTaskId: null
    }
    setCurrentSession(session)
    setFocusSessions(prev => [...prev, session])
    
    if (soundscapeId) {
      const soundscape = soundscapes.find(s => s.soundscapeId === soundscapeId)
      setCurrentSoundscape(soundscape)
      setIsPlaying(true)
    }
  }

  const endSession = () => {
    if (currentSession) {
      const updatedSession = {
        ...currentSession,
        endTime: new Date().toISOString(),
        status: 'completed'
      }
      setFocusSessions(prev => 
        prev.map(s => s.sessionId === currentSession.sessionId ? updatedSession : s)
      )
      setCurrentSession(null)
      setIsPlaying(false)
    }
  }

  const pauseSession = () => {
    if (currentSession) {
      setCurrentSession(prev => ({ ...prev, status: 'paused' }))
      setIsPlaying(false)
    }
  }

  const resumeSession = () => {
    if (currentSession) {
      setCurrentSession(prev => ({ ...prev, status: 'active' }))
      setIsPlaying(true)
    }
  }

  const createRoom = (roomName, soundscapeId) => {
    const room = {
      roomId: Date.now().toString(),
      roomName,
      hostUserId: 'current-user',
      createdAt: new Date().toISOString(),
      status: 'active',
      participants: ['current-user'],
      soundscapeId
    }
    setSharedRooms(prev => [...prev, room])
    return room
  }

  const joinRoom = (roomId) => {
    setSharedRooms(prev => 
      prev.map(room => 
        room.roomId === roomId 
          ? { ...room, participants: [...room.participants, 'current-user'] }
          : room
      )
    )
  }

  const playSoundscape = (soundscape) => {
    setCurrentSoundscape(soundscape)
    setIsPlaying(true)
  }

  const stopSoundscape = () => {
    setIsPlaying(false)
  }

  const value = {
    currentView,
    setCurrentView,
    currentSession,
    soundscapes,
    focusSessions,
    sharedRooms,
    currentSoundscape,
    isPlaying,
    startSession,
    endSession,
    pauseSession,
    resumeSession,
    createRoom,
    joinRoom,
    playSoundscape,
    stopSoundscape
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
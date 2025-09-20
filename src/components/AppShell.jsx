import React from 'react'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import SoundscapeLibrary from './SoundscapeLibrary'
import FocusSessions from './FocusSessions'
import SharedRooms from './SharedRooms'
import Settings from './Settings'
import SoundscapePlayer from './SoundscapePlayer'

export default function AppShell() {
  const { currentView } = useApp()
  const { user } = useAuth()

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'soundscapes':
        return <SoundscapeLibrary />
      case 'sessions':
        return <FocusSessions />
      case 'rooms':
        return <SharedRooms />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen gradient-bg flex">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-h-screen">
        <header className="border-b border-white/10 p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">
              Welcome back, {user?.username}
            </h1>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400">
                {user?.subscriptionTier === 'free' ? 'Free Plan' : 'Premium Plan'}
              </span>
              <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {user?.username?.[0]?.toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 lg:p-6">
          {renderCurrentView()}
        </div>

        <SoundscapePlayer />
      </main>
    </div>
  )
}
import React from 'react'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import { 
  Home, 
  Music, 
  Timer, 
  Users, 
  Settings as SettingsIcon, 
  LogOut,
  Waves
} from 'lucide-react'

export default function Sidebar() {
  const { currentView, setCurrentView } = useApp()
  const { logout } = useAuth()

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'soundscapes', icon: Music, label: 'Soundscapes' },
    { id: 'sessions', icon: Timer, label: 'Focus Sessions' },
    { id: 'rooms', icon: Users, label: 'Shared Rooms' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  ]

  return (
    <aside className="w-64 border-r border-white/10 flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <Waves className="w-8 h-8 text-accent" />
          <span className="text-xl font-bold">FocusWave</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-accent/20 text-accent border border-accent/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
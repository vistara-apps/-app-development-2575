import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Bell, 
  Calendar, 
  Link, 
  Crown, 
  Shield, 
  Volume2,
  Moon,
  Smartphone
} from 'lucide-react'

export default function Settings() {
  const { user, logout } = useAuth()
  const [notifications, setNotifications] = useState({
    sessionReminders: true,
    breakAlerts: true,
    weeklyReports: false
  })
  const [volume, setVolume] = useState(75)
  const [theme, setTheme] = useState('dark')

  const integrations = [
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      icon: Calendar,
      connected: false,
      description: 'Sync your calendar events to suggest focus sessions'
    },
    {
      id: 'todoist',
      name: 'Todoist',
      icon: Link,
      connected: false,
      description: 'Link tasks to your focus sessions'
    },
    {
      id: 'notion',
      name: 'Notion',
      icon: Link,
      connected: false,
      description: 'Connect your Notion workspace'
    }
  ]

  const handleConnect = (integrationId) => {
    // Mock integration connection
    console.log(`Connecting to ${integrationId}`)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      {/* Account Section */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <User className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Account</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              value={user?.username || ''}
              readOnly
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              readOnly
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between p-4 bg-white/5 rounded-lg">
          <div className="flex items-center space-x-3">
            <Crown className="w-5 h-5 text-yellow-400" />
            <div>
              <div className="font-medium">Current Plan: {user?.subscriptionTier === 'free' ? 'Free' : 'Premium'}</div>
              <div className="text-sm text-gray-400">
                {user?.subscriptionTier === 'free' 
                  ? 'Limited features and soundscapes' 
                  : 'Full access to all features'
                }
              </div>
            </div>
          </div>
          {user?.subscriptionTier === 'free' && (
            <button className="btn-primary px-4 py-2 rounded-lg text-sm">
              Upgrade to Premium
            </button>
          )}
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Notifications</h2>
        </div>

        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <div className="font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </div>
                <div className="text-sm text-gray-400">
                  {key === 'sessionReminders' && 'Get reminded when it\'s time for your scheduled sessions'}
                  {key === 'breakAlerts' && 'Receive alerts when it\'s time for a break'}
                  {key === 'weeklyReports' && 'Get weekly productivity reports via email'}
                </div>
              </div>
              <button
                onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  value ? 'bg-accent' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Audio Settings */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Volume2 className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Audio Settings</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Master Volume</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-sm w-12">{volume}%</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Audio Quality</label>
            <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
              <option value="high">High Quality (320kbps)</option>
              <option value="medium">Medium Quality (192kbps)</option>
              <option value="low">Low Quality (128kbps)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Link className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Integrations</h2>
        </div>

        <div className="space-y-4">
          {integrations.map((integration) => {
            const Icon = integration.icon
            return (
              <div key={integration.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-6 h-6 text-gray-400" />
                  <div>
                    <div className="font-medium">{integration.name}</div>
                    <div className="text-sm text-gray-400">{integration.description}</div>
                  </div>
                </div>
                <button
                  onClick={() => handleConnect(integration.id)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    integration.connected
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'glass-card border border-white/20 hover:border-accent/50'
                  }`}
                >
                  {integration.connected ? 'Connected' : 'Connect'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Privacy & Security</h2>
        </div>

        <div className="space-y-4">
          <button className="w-full text-left p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="font-medium">Export Data</div>
            <div className="text-sm text-gray-400">Download all your FocusWave data</div>
          </button>
          
          <button className="w-full text-left p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="font-medium">Privacy Settings</div>
            <div className="text-sm text-gray-400">Manage your data sharing preferences</div>
          </button>
          
          <button 
            onClick={logout}
            className="w-full text-left p-4 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors text-red-400"
          >
            <div className="font-medium">Sign Out</div>
            <div className="text-sm opacity-80">Sign out of your FocusWave account</div>
          </button>
        </div>
      </div>
    </div>
  )
}
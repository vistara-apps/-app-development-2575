import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Users, Plus, Share, Crown, Timer, Music } from 'lucide-react'

export default function SharedRooms() {
  const { sharedRooms, soundscapes, createRoom, joinRoom } = useApp()
  const [showCreateRoom, setShowCreateRoom] = useState(false)
  const [roomName, setRoomName] = useState('')
  const [selectedSoundscape, setSelectedSoundscape] = useState(soundscapes[0]?.soundscapeId || '')
  const [joinRoomId, setJoinRoomId] = useState('')

  const handleCreateRoom = () => {
    if (roomName.trim()) {
      createRoom(roomName, selectedSoundscape)
      setRoomName('')
      setShowCreateRoom(false)
    }
  }

  const handleJoinRoom = () => {
    if (joinRoomId.trim()) {
      joinRoom(joinRoomId)
      setJoinRoomId('')
    }
  }

  const copyRoomLink = (roomId) => {
    const link = `${window.location.origin}/room/${roomId}`
    navigator.clipboard.writeText(link)
    // In a real app, show a toast notification
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Shared Focus Rooms</h1>
          <p className="text-gray-400">Collaborate and stay focused together with your team</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            type="text"
            placeholder="Enter room ID to join..."
            value={joinRoomId}
            onChange={(e) => setJoinRoomId(e.target.value)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
          <button
            onClick={handleJoinRoom}
            className="glass-card px-4 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm"
          >
            Join
          </button>
          <button
            onClick={() => setShowCreateRoom(true)}
            className="btn-primary px-6 py-2 rounded-lg flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Room</span>
          </button>
        </div>
      </div>

      {/* Premium Feature Notice */}
      <div className="glass-card rounded-lg p-6 border border-yellow-400/30">
        <div className="flex items-center space-x-3 mb-3">
          <Crown className="w-5 h-5 text-yellow-400" />
          <span className="font-medium">Premium Feature</span>
        </div>
        <p className="text-sm text-gray-400 mb-3">
          Shared Focus Rooms are available for Premium subscribers. Free users can create 1 room with up to 3 participants.
        </p>
        <button className="btn-primary px-4 py-2 rounded text-sm">
          Upgrade to Premium
        </button>
      </div>

      {/* Create Room Modal */}
      {showCreateRoom && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Create New Room</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Room Name</label>
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  placeholder="Enter room name..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Default Soundscape</label>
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
                onClick={() => setShowCreateRoom(false)}
                className="flex-1 glass-card py-2 px-4 rounded-lg hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateRoom}
                className="flex-1 btn-primary py-2 px-4 rounded-lg"
              >
                Create Room
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rooms Grid */}
      {sharedRooms.length === 0 ? (
        <div className="glass-card rounded-lg p-12 text-center">
          <Users className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
          <h3 className="text-lg font-medium mb-2">No rooms yet</h3>
          <p className="text-gray-400 mb-6">Create your first shared focus room to collaborate with others</p>
          <button
            onClick={() => setShowCreateRoom(true)}
            className="btn-primary px-6 py-2 rounded-lg"
          >
            Create Your First Room
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sharedRooms.map((room) => {
            const soundscape = soundscapes.find(s => s.soundscapeId === room.soundscapeId)
            
            return (
              <div key={room.roomId} className="glass-card rounded-lg p-6 hover:scale-105 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">{room.roomName}</h3>
                  <button
                    onClick={() => copyRoomLink(room.roomId)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Copy room link"
                  >
                    <Share className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="w-4 h-4 text-accent" />
                    <span>{room.participants.length} participants</span>
                  </div>
                  
                  {soundscape && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Music className="w-4 h-4 text-accent" />
                      <span>{soundscape.name}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Timer className="w-4 h-4 text-accent" />
                    <span>Created {new Date(room.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="flex-1 btn-primary py-2 px-4 rounded-lg text-sm">
                    Join Room
                  </button>
                  <div className={`w-3 h-3 rounded-full ${
                    room.status === 'active' ? 'bg-green-400' : 'bg-gray-400'
                  }`} title={`Room is ${room.status}`} />
                </div>

                <div className="mt-3 text-xs text-gray-400">
                  Room ID: {room.roomId}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Room Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h3 className="font-semibold mb-3">Room Features</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Real-time session synchronization</li>
            <li>• Shared soundscape listening</li>
            <li>• Participant status updates</li>
            <li>• Session progress tracking</li>
          </ul>
        </div>

        <div className="glass-card rounded-lg p-6">
          <h3 className="font-semibold mb-3">Collaboration Tips</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Set shared focus goals</li>
            <li>• Use consistent session timing</li>
            <li>• Choose ambient soundscapes</li>
            <li>• Respect others' focus time</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
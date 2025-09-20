import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Play, Pause, Volume2, Star, Crown } from 'lucide-react'

export default function SoundscapeLibrary() {
  const { soundscapes, playSoundscape, stopSoundscape, currentSoundscape, isPlaying } = useApp()
  const [filter, setFilter] = useState('all')

  const filteredSoundscapes = soundscapes.filter(soundscape => {
    if (filter === 'all') return true
    return soundscape.tags.includes(filter)
  })

  const tags = ['all', 'nature', 'ambient', 'music', 'rain', 'ocean', 'forest', 'cafe', 'lofi']

  const handlePlay = (soundscape) => {
    if (currentSoundscape?.soundscapeId === soundscape.soundscapeId && isPlaying) {
      stopSoundscape()
    } else {
      playSoundscape(soundscape)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Soundscape Library</h1>
          <p className="text-gray-400">Discover adaptive audio environments for focused work</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Crown className="w-5 h-5 text-yellow-400" />
          <span className="text-sm">Premium soundscapes available</span>
        </div>
      </div>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filter === tag
                ? 'bg-accent text-white'
                : 'glass-card border border-white/20 hover:border-accent/50'
            }`}
          >
            {tag.charAt(0).toUpperCase() + tag.slice(1)}
          </button>
        ))}
      </div>

      {/* Soundscape Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSoundscapes.map((soundscape) => {
          const isCurrentlyPlaying = currentSoundscape?.soundscapeId === soundscape.soundscapeId && isPlaying
          
          return (
            <div key={soundscape.soundscapeId} className="glass-card rounded-lg overflow-hidden group hover:scale-105 transition-all">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 relative flex items-center justify-center">
                <button
                  onClick={() => handlePlay(soundscape)}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors group"
                >
                  {isCurrentlyPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </button>
                
                {soundscape.isAdaptive && (
                  <div className="absolute top-3 right-3">
                    <div className="glass-card px-2 py-1 text-xs font-medium">
                      AI Adaptive
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{soundscape.name}</h3>
                  <Volume2 className={`w-4 h-4 ${isCurrentlyPlaying ? 'text-accent' : 'text-gray-400'}`} />
                </div>
                
                <p className="text-sm text-gray-400 mb-3">{soundscape.description}</p>
                
                <div className="flex flex-wrap gap-1">
                  {soundscape.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-white/10 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Premium Upgrade CTA */}
      <div className="glass-card rounded-lg p-6 border border-yellow-400/30">
        <div className="flex items-center space-x-3 mb-4">
          <Crown className="w-6 h-6 text-yellow-400" />
          <h3 className="text-lg font-semibold">Unlock Premium Soundscapes</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Access 50+ exclusive adaptive soundscapes, personalized recommendations, 
          and advanced audio features with FocusWave Premium.
        </p>
        <button className="btn-primary px-6 py-2 rounded-lg">
          Upgrade to Premium
        </button>
      </div>
    </div>
  )
}
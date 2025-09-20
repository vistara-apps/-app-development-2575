import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  SkipBack, 
  SkipForward,
  Minimize2,
  Maximize2
} from 'lucide-react'

export default function SoundscapePlayer() {
  const { currentSoundscape, isPlaying, stopSoundscape, playSoundscape, soundscapes } = useApp()
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && currentSoundscape) {
        // In a real app, you would set the audio source here
        // audioRef.current.src = currentSoundscape.audioUrl
        audioRef.current.volume = isMuted ? 0 : volume
        // audioRef.current.play()
      } else {
        // audioRef.current.pause()
      }
    }
  }, [isPlaying, currentSoundscape, volume, isMuted])

  const handlePlayPause = () => {
    if (isPlaying) {
      stopSoundscape()
    } else if (currentSoundscape) {
      playSoundscape(currentSoundscape)
    }
  }

  const handlePrevious = () => {
    if (!currentSoundscape) return
    const currentIndex = soundscapes.findIndex(s => s.soundscapeId === currentSoundscape.soundscapeId)
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : soundscapes.length - 1
    playSoundscape(soundscapes[previousIndex])
  }

  const handleNext = () => {
    if (!currentSoundscape) return
    const currentIndex = soundscapes.findIndex(s => s.soundscapeId === currentSoundscape.soundscapeId)
    const nextIndex = currentIndex < soundscapes.length - 1 ? currentIndex + 1 : 0
    playSoundscape(soundscapes[nextIndex])
  }

  if (!currentSoundscape) return null

  return (
    <div className={`fixed bottom-0 left-0 right-0 border-t border-white/10 backdrop-blur-lg transition-all duration-300 ${
      isMinimized ? 'bg-black/80' : 'bg-black/90'
    }`}>
      <audio ref={audioRef} loop />
      
      <div className={`px-4 transition-all duration-300 ${isMinimized ? 'py-2' : 'py-4'}`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Track Info */}
          <div className="flex items-center space-x-4 flex-1">
            <div className={`${isMinimized ? 'w-8 h-8' : 'w-12 h-12'} bg-gradient-to-br from-accent/40 to-primary/40 rounded-lg flex items-center justify-center transition-all`}>
              <Volume2 className={`${isMinimized ? 'w-4 h-4' : 'w-6 h-6'} text-white`} />
            </div>
            
            <div className={`${isMinimized ? 'hidden sm:block' : 'block'}`}>
              <div className="font-medium">{currentSoundscape.name}</div>
              {!isMinimized && (
                <div className="text-sm text-gray-400">{currentSoundscape.description}</div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePrevious}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={handlePlayPause}
              className="btn-primary p-3 rounded-full hover:scale-110 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </button>
            
            <button
              onClick={handleNext}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Volume & Minimize */}
          <div className="flex items-center space-x-4 flex-1 justify-end">
            {!isMinimized && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const newVolume = parseFloat(e.target.value)
                    setVolume(newVolume)
                    if (newVolume > 0) setIsMuted(false)
                  }}
                  className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            )}
            
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMinimized ? (
                <Maximize2 className="w-4 h-4" />
              ) : (
                <Minimize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar (only when not minimized) */}
        {!isMinimized && (
          <div className="mt-4">
            <div className="w-full bg-white/10 rounded-full h-1">
              <div 
                className="bg-gradient-to-r from-accent to-primary h-1 rounded-full transition-all duration-1000"
                style={{ width: '45%' }} // Mock progress
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
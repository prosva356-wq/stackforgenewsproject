import { createContext, useContext, useState } from 'react'

const AudioPlayerContext = createContext(null)

export function AudioPlayerProvider({ children }) {
  const [currentEpisode, setCurrentEpisode] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const playEpisode = (episode, showTitle = '') => {
    setCurrentEpisode({ ...episode, showTitle: showTitle || episode.showTitle || 'STACKFORGE Podcast' })
    setIsPlaying(true)
  }

  const togglePlay = () => setIsPlaying((prev) => !prev)

  const closePlayer = () => {
    setIsPlaying(false)
    setCurrentEpisode(null)
  }

  return (
    <AudioPlayerContext.Provider
      value={{ currentEpisode, isPlaying, setIsPlaying, playEpisode, togglePlay, closePlayer }}
    >
      {children}
    </AudioPlayerContext.Provider>
  )
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext)
  if (!ctx) throw new Error('useAudioPlayer must be used inside AudioPlayerProvider')
  return ctx
}
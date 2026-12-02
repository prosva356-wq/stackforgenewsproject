import { useEffect, useRef } from 'react'
import { Pause, Play, Volume2, X } from 'lucide-react'
import { useAudioPlayer } from '../../context/AudioPlayerContext'

export default function GlobalAudioPlayer() {
  const { currentEpisode, isPlaying, setIsPlaying, togglePlay, closePlayer } = useAudioPlayer()
  const audioRef = useRef(null)

  useEffect(() => {
    if (!audioRef.current || !currentEpisode) return
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false))
    } else {
      audioRef.current.pause()
    }
  }, [currentEpisode, isPlaying, setIsPlaying])

  if (!currentEpisode) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-slate-900 text-white border-t border-slate-700 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Volume2 className="w-5 h-5 text-red-500 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-slate-400 truncate">{currentEpisode.showTitle}</p>
            <p className="text-sm font-semibold truncate">{currentEpisode.title}</p>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={currentEpisode.audioUrl}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={togglePlay}
            className="p-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={closePlayer}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
            aria-label="Close player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
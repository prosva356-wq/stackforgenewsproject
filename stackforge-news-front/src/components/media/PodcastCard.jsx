import { Headphones, Play } from 'lucide-react'
import { useAudioPlayer } from '../../context/AudioPlayerContext'
import { formatMinutes } from '../../utils/formatDuration'

export default function PodcastCard({ podcast }) {
  const { playEpisode } = useAudioPlayer()
  const latest = podcast.episodes?.[0]

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
      {podcast.coverImageUrl ? (
        <img src={podcast.coverImageUrl} alt={podcast.showTitle} className="h-44 w-full object-cover" />
      ) : (
        <div className="h-44 bg-slate-800 flex items-center justify-center text-slate-400">
          <Headphones className="w-10 h-10" />
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-base">{podcast.showTitle}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">{podcast.description}</p>
        </div>
        {latest && (
          <button
            type="button"
            onClick={() => playEpisode(latest, podcast.showTitle)}
            className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-red-600 text-white text-xs font-semibold transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            <span className="truncate">Play: {latest.title} ({formatMinutes(latest.durationMinutes)})</span>
          </button>
        )}
      </div>
    </div>
  )
}
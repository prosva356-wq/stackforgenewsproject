import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'
import { podcastApi } from '../../api/podcastApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import { useAudioPlayer } from '../../context/AudioPlayerContext'
import { formatMinutes } from '../../utils/formatDuration'

export default function PodcastsPage() {
  const [podcasts, setPodcasts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { playEpisode } = useAudioPlayer()

  useEffect(() => {
    podcastApi.getAll()
      .then((res) => setPodcasts(Array.isArray(res) ? res : []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold border-b border-slate-200 dark:border-slate-800 pb-3">
        Podcasts
      </h1>
      <ErrorBanner message={error} />
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : podcasts.length > 0 ? (
        <div className="space-y-8">
          {podcasts.map((podcast) => (
            <div key={podcast.podcastId} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {podcast.coverImageUrl && (
                  <img src={podcast.coverImageUrl} alt={podcast.showTitle} className="w-24 h-24 rounded-lg object-cover shrink-0" />
                )}
                <div>
                  <h2 className="text-xl font-bold">{podcast.showTitle}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{podcast.description}</p>
                </div>
              </div>
              {podcast.episodes?.length > 0 && (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {podcast.episodes.map((ep) => (
                    <div key={ep.episodeId} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-sm">{ep.title}</p>
                        <p className="text-xs text-slate-500">{formatMinutes(ep.durationMinutes)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playEpisode(ep, podcast.showTitle)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                      >
                        <Play className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No podcasts published yet.</p>
      )}
    </div>
  )
}
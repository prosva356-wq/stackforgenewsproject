import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'
import { videoApi } from '../../api/videoApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import VideoPlayerModal from '../../components/media/VideoPlayerModal'
import { formatDuration } from '../../utils/formatDuration'

export default function WatchPage() {
  const [videos, setVideos] = useState([])
  const [videoType, setVideoType] = useState('')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    videoApi.getVideos(videoType ? { videoType } : {})
      .then((res) => setVideos(res?.content ?? res ?? []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [videoType])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <h1 className="text-2xl font-extrabold">Watch &amp; Shorts</h1>
        <select
          value={videoType}
          onChange={(e) => setVideoType(e.target.value)}
          className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        >
          <option value="">All Videos</option>
          <option value="short">Shorts</option>
          <option value="news_report">News Reports</option>
          <option value="documentary">Documentaries</option>
          <option value="live_stream">Live Streams</option>
        </select>
      </div>

      <ErrorBanner message={error} />
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v) => (
            <button
              key={v.videoId}
              type="button"
              onClick={() => setSelected(v)}
              className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div className="aspect-video relative bg-slate-900">
                {v.thumbnailUrl && (
                  <img src={v.thumbnailUrl} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                )}
                <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-white text-xs">
                  {formatDuration(v.durationSeconds)}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="p-3 rounded-full bg-red-600/90 text-white">
                    <Play className="w-5 h-5 fill-current" />
                  </span>
                </span>
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase text-red-600">{v.videoType}</span>
                <h3 className="font-bold text-sm mt-1 line-clamp-2">{v.title}</h3>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No videos available.</p>
      )}

      <VideoPlayerModal video={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
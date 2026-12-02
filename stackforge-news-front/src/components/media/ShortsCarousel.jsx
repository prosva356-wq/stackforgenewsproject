import { useState } from 'react'
import { Play } from 'lucide-react'
import { formatDuration } from '../../utils/formatDuration'
import VideoPlayerModal from './VideoPlayerModal'

export default function ShortsCarousel({ videos = [] }) {
  const [selected, setSelected] = useState(null)

  if (!videos || videos.length === 0) return null

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {videos.map((v) => (
          <button
            key={v.videoId}
            type="button"
            onClick={() => setSelected(v)}
            className="group relative w-44 sm:w-48 shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 text-left"
          >
            <div className="aspect-[9/14] relative">
              {v.thumbnailUrl ? (
                <img src={v.thumbnailUrl} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              ) : (
                <div className="w-full h-full bg-slate-800" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-semibold">
                {formatDuration(v.durationSeconds)}
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="p-2.5 rounded-full bg-red-600/90 text-white group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-current" />
                </span>
              </span>
              <p className="absolute bottom-2.5 inset-x-2.5 text-xs font-semibold text-white line-clamp-2">
                {v.title}
              </p>
            </div>
          </button>
        ))}
      </div>
      <VideoPlayerModal video={selected} onClose={() => setSelected(null)} />
    </>
  )
}
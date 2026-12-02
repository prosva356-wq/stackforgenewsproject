import { X } from 'lucide-react'

export default function VideoPlayerModal({ video, onClose }) {
  if (!video) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-slate-950 border border-slate-800 rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
          <h3 className="font-semibold text-white text-sm sm:text-base truncate">{video.title}</h3>
          <button type="button" onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <video src={video.videoUrl} poster={video.thumbnailUrl} controls autoPlay className="w-full h-full" />
        </div>
      </div>
    </div>
  )
}
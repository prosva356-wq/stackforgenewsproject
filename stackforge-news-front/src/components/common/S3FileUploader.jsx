import { useState } from 'react'
import { UploadCloud, Trash2, Loader2, Film, Music, FileImage } from 'lucide-react'
import { mediaApi } from '../../api/mediaApi'

export default function S3FileUploader({
  folder = 'media',
  accept = 'image/*,video/*,audio/*',
  label = 'Drag & drop or click to upload to S3/R2',
  valueUrl = '',
  valueKey = '',
  onUploaded,
  onRemoved,
}) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)

  const processFile = async (file) => {
    if (!file) return
    setUploading(true)
    setProgress(0)
    setError(null)
    try {
      const res = await mediaApi.upload(file, folder, setProgress)
      onUploaded?.(res)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = async () => {
    setError(null)
    try {
      if (valueKey) {
        await mediaApi.deleteFile(valueKey)
      }
      onRemoved?.()
      onUploaded?.({ url: '', s3Key: '' })
    } catch (err) {
      setError(err.message)
    }
  }

  const isVideo = valueUrl && /\.(mp4|webm|mov)(\?|$)/i.test(valueUrl)
  const isAudio = valueUrl && /\.(mp3|wav|ogg|m4a)(\?|$)/i.test(valueUrl)

  return (
    <div className="space-y-2.5">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          processFile(e.dataTransfer.files?.[0])
        }}
        className={`relative rounded-xl border-2 border-dashed p-4 transition-colors text-center ${
          dragging
            ? 'border-red-600 bg-red-50/50 dark:bg-red-950/20'
            : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 hover:border-red-500'
        }`}
      >
        <label className="cursor-pointer flex flex-col items-center gap-1.5">
          {uploading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-red-600" />
              <span className="text-xs font-semibold">Uploading... {progress}%</span>
              <div className="w-48 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-red-600 transition-all" style={{ width: `${progress}%` }} />
              </div>
            </>
          ) : (
            <>
              <UploadCloud className="w-6 h-6 text-red-600" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
              <span className="text-[11px] text-slate-500">Folder: /{folder} (Max 50MB)</span>
            </>
          )}
          <input
            type="file"
            accept={accept}
            onChange={(e) => processFile(e.target.files?.[0])}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      {valueUrl && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {isVideo ? (
              <video src={valueUrl} className="w-16 h-12 rounded object-cover bg-black shrink-0" />
            ) : isAudio ? (
              <div className="w-12 h-12 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                <Music className="w-5 h-5 text-red-600" />
              </div>
            ) : (
              <img src={valueUrl} alt="Preview" className="w-16 h-12 rounded object-cover bg-slate-100 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate flex items-center gap-1">
                {isVideo ? <Film className="w-3.5 h-3.5" /> : isAudio ? <Music className="w-3.5 h-3.5" /> : <FileImage className="w-3.5 h-3.5" />}
                <span className="truncate">{valueKey || 'External URL'}</span>
              </p>
              <a href={valueUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] text-red-600 hover:underline truncate block">
                {valueUrl}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
            title="Remove file"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
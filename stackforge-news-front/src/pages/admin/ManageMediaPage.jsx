import { useEffect, useState } from 'react'
import { Film, Headphones, Plus, Trash2 } from 'lucide-react'
import { podcastApi } from '../../api/podcastApi'
import { taxonomyApi } from '../../api/taxonomyApi'
import { videoApi } from '../../api/videoApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import S3FileUploader from '../../components/common/S3FileUploader'
import { useToast } from '../../context/ToastContext'
import { formatDuration, formatMinutes } from '../../utils/formatDuration'

const VIDEO_TYPES = ['short', 'news_report', 'documentary', 'live_stream']

export default function ManageMediaPage() {
  const { addToast } = useToast()
  const [tab, setTab] = useState('videos')
  const [videos, setVideos] = useState([])
  const [podcasts, setPodcasts] = useState([])
  const [categories, setCategories] = useState([])
  const [error, setError] = useState(null)

  const [videoForm, setVideoForm] = useState({
    title: '', videoUrl: '', videoS3Key: '', thumbnailUrl: '', thumbnailS3Key: '',
    durationSeconds: 60, videoType: 'short', categoryId: '',
  })
  const [podcastForm, setPodcastForm] = useState({
    showTitle: '', description: '', coverImageUrl: '', coverImageKey: '',
  })
  const [episodeForm, setEpisodeForm] = useState({
    podcastId: '', title: '', audioUrl: '', audioS3Key: '', durationMinutes: 20,
  })

  const load = async () => {
    try {
      const [vRes, pRes, cRes] = await Promise.all([
        videoApi.getVideos({ size: 50 }),
        podcastApi.getAll(),
        taxonomyApi.getCategories(),
      ])
      setVideos(vRes?.content ?? [])
      setPodcasts(pRes || [])
      setCategories(cRes || [])
      if (cRes?.length && !videoForm.categoryId) {
        setVideoForm((f) => ({ ...f, categoryId: cRes[0].categoryId }))
      }
      if (pRes?.length && !episodeForm.podcastId) {
        setEpisodeForm((f) => ({ ...f, podcastId: pRes[0].podcastId }))
      }
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { load() }, [])

  const handleCreateVideo = async (e) => {
    e.preventDefault()
    try {
      await videoApi.create({
        ...videoForm,
        durationSeconds: Number(videoForm.durationSeconds),
        categoryId: Number(videoForm.categoryId),
      })
      addToast('Video published')
      setVideoForm((f) => ({ ...f, title: '', videoUrl: '', videoS3Key: '', thumbnailUrl: '', thumbnailS3Key: '' }))
      load()
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const handleCreatePodcast = async (e) => {
    e.preventDefault()
    try {
      await podcastApi.create(podcastForm)
      addToast('Podcast show created')
      setPodcastForm({ showTitle: '', description: '', coverImageUrl: '', coverImageKey: '' })
      load()
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const handleAddEpisode = async (e) => {
    e.preventDefault()
    try {
      await podcastApi.addEpisode(episodeForm.podcastId, {
        title: episodeForm.title,
        audioUrl: episodeForm.audioUrl,
        audioS3Key: episodeForm.audioS3Key,
        durationMinutes: Number(episodeForm.durationMinutes),
      })
      addToast('Podcast episode added')
      setEpisodeForm((f) => ({ ...f, title: '', audioUrl: '', audioS3Key: '' }))
      load()
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
        <h1 className="text-2xl font-extrabold">Videos, Shorts &amp; Podcasts</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => setTab('videos')} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold ${tab === 'videos' ? 'bg-red-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}>
            <Film className="w-4 h-4" /> Videos &amp; Shorts
          </button>
          <button type="button" onClick={() => setTab('podcasts')} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold ${tab === 'podcasts' ? 'bg-red-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}>
            <Headphones className="w-4 h-4" /> Podcasts &amp; Episodes
          </button>
        </div>
      </div>

      <ErrorBanner message={error} />

      {tab === 'videos' ? (
        <div className="space-y-6">
          <form onSubmit={handleCreateVideo} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="font-bold text-sm">Add Video / Short</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <input required placeholder="Video Title" value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} className="md:col-span-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <select value={videoForm.videoType} onChange={(e) => setVideoForm({ ...videoForm, videoType: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                {VIDEO_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={videoForm.categoryId} onChange={(e) => setVideoForm({ ...videoForm, categoryId: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                {categories.map((c) => <option key={c.categoryId} value={c.categoryId}>{c.name}</option>)}
              </select>
              <input required type="number" min="1" placeholder="Duration (seconds)" value={videoForm.durationSeconds} onChange={(e) => setVideoForm({ ...videoForm, durationSeconds: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <input required placeholder="Video URL (or upload below)" value={videoForm.videoUrl} onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })} className="md:col-span-3 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <S3FileUploader folder="videos" accept="video/*" label="Upload Video File" valueUrl={videoForm.videoUrl} valueKey={videoForm.videoS3Key} onUploaded={({ url, s3Key }) => setVideoForm((f) => ({ ...f, videoUrl: url, videoS3Key: s3Key }))} />
              <S3FileUploader folder="thumbnails" accept="image/*" label="Upload Thumbnail Image" valueUrl={videoForm.thumbnailUrl} valueKey={videoForm.thumbnailS3Key} onUploaded={({ url, s3Key }) => setVideoForm((f) => ({ ...f, thumbnailUrl: url, thumbnailS3Key: s3Key }))} />
            </div>

            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">
              <Plus className="w-4 h-4" /> Save Video
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
            {videos.map((v) => (
              <div key={v.videoId} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  {v.thumbnailUrl && <img src={v.thumbnailUrl} alt={v.title} className="w-16 h-10 rounded object-cover" />}
                  <div>
                    <p className="font-semibold">{v.title}</p>
                    <p className="text-slate-500">{v.videoType} • {formatDuration(v.durationSeconds)} • {v.categoryName}</p>
                  </div>
                </div>
                <button type="button" onClick={async () => { await videoApi.remove(v.videoId); addToast('Video deleted'); load() }} className="p-2 text-red-600 hover:bg-red-50 rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form onSubmit={handleCreatePodcast} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 text-xs">
              <h2 className="font-bold text-sm">Create Podcast Show</h2>
              <input required placeholder="Show Title" value={podcastForm.showTitle} onChange={(e) => setPodcastForm({ ...podcastForm, showTitle: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <textarea placeholder="Description" rows={2} value={podcastForm.description} onChange={(e) => setPodcastForm({ ...podcastForm, description: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <S3FileUploader folder="podcasts" accept="image/*" label="Upload Cover Image" valueUrl={podcastForm.coverImageUrl} valueKey={podcastForm.coverImageKey} onUploaded={({ url, s3Key }) => setPodcastForm((f) => ({ ...f, coverImageUrl: url, coverImageKey: s3Key }))} />
              <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Create Show</button>
            </form>

            <form onSubmit={handleAddEpisode} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 text-xs">
              <h2 className="font-bold text-sm">Add Podcast Episode</h2>
              <select required value={episodeForm.podcastId} onChange={(e) => setEpisodeForm({ ...episodeForm, podcastId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                {podcasts.map((p) => <option key={p.podcastId} value={p.podcastId}>{p.showTitle}</option>)}
              </select>
              <input required placeholder="Episode Title" value={episodeForm.title} onChange={(e) => setEpisodeForm({ ...episodeForm, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" min="1" placeholder="Duration (minutes)" value={episodeForm.durationMinutes} onChange={(e) => setEpisodeForm({ ...episodeForm, durationMinutes: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
                <input required placeholder="Audio URL" value={episodeForm.audioUrl} onChange={(e) => setEpisodeForm({ ...episodeForm, audioUrl: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              </div>
              <S3FileUploader folder="podcasts/audio" accept="audio/*" label="Upload Audio File (MP3/WAV)" valueUrl={episodeForm.audioUrl} valueKey={episodeForm.audioS3Key} onUploaded={({ url, s3Key }) => setEpisodeForm((f) => ({ ...f, audioUrl: url, audioS3Key: s3Key }))} />
              <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Add Episode</button>
            </form>
          </div>

          <div className="space-y-4">
            {podcasts.map((p) => (
              <div key={p.podcastId} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm">{p.showTitle}</h3>
                    <p className="text-slate-500">{p.description}</p>
                  </div>
                  <button type="button" onClick={async () => { await podcastApi.remove(p.podcastId); addToast('Podcast deleted'); load() }} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
                {p.episodes?.length > 0 && (
                  <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-700 space-y-1.5">
                    {p.episodes.map((ep) => (
                      <div key={ep.episodeId} className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{ep.title}</span>
                        <span>{formatMinutes(ep.durationMinutes)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
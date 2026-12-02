import { useState } from 'react'
import { Bookmark } from 'lucide-react'
import { bookmarkApi } from '../../api/bookmarkApi'
import { useAuth } from '../../context/AuthContext'

export default function BookmarkButton({ articleId, episodeId }) {
  const { isAuthenticated } = useAuth()
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  if (!isAuthenticated) return null

  const handleSave = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (busy || saved) return
    setBusy(true)
    try {
      await bookmarkApi.addBookmark({ articleId, episodeId })
      setSaved(true)
    } catch {
      // ignore duplicate/error
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      disabled={busy}
      title={saved ? 'Saved to My Feed' : 'Save to My Feed'}
      className={`p-1.5 rounded-full border transition-colors ${
        saved
          ? 'bg-red-600 border-red-600 text-white'
          : 'border-slate-200 dark:border-slate-700 hover:border-red-600 text-slate-500 dark:text-slate-300'
      }`}
    >
      <Bookmark className="w-3.5 h-3.5" />
    </button>
  )
}
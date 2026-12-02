import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { bookmarkApi } from '../../api/bookmarkApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import { formatDate } from '../../utils/formatDate'

export default function MyFeedPage() {
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = () => {
    setLoading(true)
    bookmarkApi.getMyBookmarks()
      .then((res) => setBookmarks(Array.isArray(res) ? res : []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleRemove = async (id) => {
    await bookmarkApi.removeBookmark(id)
    setBookmarks((prev) => prev.filter((b) => b.bookmarkId !== id))
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold border-b border-slate-200 dark:border-slate-800 pb-3">
        My Feed — Saved Bookmarks
      </h1>
      <ErrorBanner message={error} />
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : bookmarks.length > 0 ? (
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          {bookmarks.map((b) => (
            <div key={b.bookmarkId} className="p-4 flex items-center justify-between gap-4">
              <div>
                {b.articleSlug ? (
                  <Link to={`/articles/${b.articleSlug}`} className="font-semibold hover:text-red-600">
                    {b.articleTitle}
                  </Link>
                ) : (
                  <p className="font-semibold">{b.episodeTitle}</p>
                )}
                <p className="text-xs text-slate-500 mt-0.5">Saved {formatDate(b.savedAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(b.bookmarkId)}
                className="p-2 text-slate-400 hover:text-red-600"
                title="Remove bookmark"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">You have no saved bookmarks yet.</p>
      )}
    </div>
  )
}
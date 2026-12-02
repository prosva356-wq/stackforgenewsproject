import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import { articleApi } from '../../api/articleApi'

export default function TrendingTopicsBar() {
  const [tags, setTags] = useState([])

  useEffect(() => {
    articleApi.getTags(true)
      .then((res) => {
        if (Array.isArray(res)) setTags(res)
      })
      .catch(() => {})
  }, [])

  if (!tags || tags.length === 0) return null

  return (
    <div className="flex items-center gap-2 overflow-x-auto py-2">
      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red-600 shrink-0">
        <TrendingUp className="w-3.5 h-3.5" />
        Trending
      </span>
      {tags.map((tag) => (
        <Link
          key={tag.tagId}
          to={`/search?tag=${encodeURIComponent(tag.name)}`}
          className="px-3 py-1 rounded-full text-xs font-medium bg-slate-200/70 dark:bg-slate-800 hover:bg-red-600 hover:text-white transition-colors whitespace-nowrap"
        >
          #{tag.name}
        </Link>
      ))}
    </div>
  )
}
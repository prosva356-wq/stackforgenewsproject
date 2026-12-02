import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import ArticleCard from '../../components/news/ArticleCard'
import { useArticles } from '../../hooks/useArticles'
import { useDebounce } from '../../hooks/useDebounce'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTag = searchParams.get('tag') || ''
  const initialQ = searchParams.get('q') || ''
  const [input, setInput] = useState(initialTag || initialQ)
  const debounced = useDebounce(input, 350)

  const { articles, loading, error } = useArticles({
    tag: initialTag || undefined,
    size: 30,
  })

  const filtered = debounced && !initialTag
    ? articles.filter(
        (a) =>
          a.title?.toLowerCase().includes(debounced.toLowerCase()) ||
          a.summary?.toLowerCase().includes(debounced.toLowerCase())
      )
    : articles

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold">
          {initialTag ? `Tag: #${initialTag}` : 'Search Articles'}
        </h1>
        <input
          type="search"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setSearchParams(e.target.value ? { q: e.target.value } : {})
          }}
          placeholder="Filter stories..."
          className="px-4 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 w-full sm:w-72"
        />
      </div>

      <ErrorBanner message={error} />
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <ArticleCard key={article.articleId} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No matching articles found.</p>
      )}
    </div>
  )
}
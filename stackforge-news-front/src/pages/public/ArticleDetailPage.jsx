import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { articleApi } from '../../api/articleApi'
import AdSlot from '../../components/ads/AdSlot'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import BookmarkButton from '../../components/news/BookmarkButton'
import { formatDate } from '../../utils/formatDate'

export default function ArticleDetailPage() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    articleApi.getBySlug(slug)
      .then(setArticle)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <LoadingSkeleton variant="hero" />
  if (error) return <ErrorBanner message={error} />
  if (!article) return null

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <article className="lg:col-span-3 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <Link
              to={`/category/${article.categorySlug}`}
              className="text-xs font-bold uppercase tracking-wider text-red-600 hover:underline"
            >
              {article.categoryName}
            </Link>
            <BookmarkButton articleId={article.articleId} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{article.title}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">{article.summary}</p>
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{article.authorName}</span>
            {article.authorRoleTitle && <span>({article.authorRoleTitle})</span>}
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>

        {article.featuredImageUrl && (
          <img
            src={article.featuredImageUrl}
            alt={article.title}
            className="w-full max-h-[460px] object-cover rounded-xl"
          />
        )}

        <AdSlot placement="in_article" />

        <div className="prose prose-slate dark:prose-invert max-w-none whitespace-pre-line leading-relaxed text-base">
          {article.content}
        </div>

        {article.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                to={`/search?tag=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full text-xs bg-slate-200 dark:bg-slate-800 hover:bg-red-600 hover:text-white transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </article>

      <aside className="space-y-6">
        <AdSlot placement="sidebar" />
      </aside>
    </div>
  )
}
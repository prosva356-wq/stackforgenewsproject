import { Link } from 'react-router-dom'
import { formatRelativeTime } from '../../utils/formatDate'
import BookmarkButton from './BookmarkButton'

export default function ArticleCard({ article }) {
  return (
    <article className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
      <Link to={`/articles/${article.slug}`} className="block aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
        {article.featuredImageUrl && (
          <img
            src={article.featuredImageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </Link>
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-600">
              {article.contentType === 'sponsored' ? 'Sponsored' : article.categoryName}
            </span>
            <BookmarkButton articleId={article.articleId} />
          </div>
          <Link to={`/articles/${article.slug}`}>
            <h3 className="font-bold text-base leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
              {article.title}
            </h3>
          </Link>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1.5">
            {article.summary}
          </p>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center justify-between">
          <span>{article.authorName}</span>
          <span>{formatRelativeTime(article.publishedAt)}</span>
        </div>
      </div>
    </article>
  )
}
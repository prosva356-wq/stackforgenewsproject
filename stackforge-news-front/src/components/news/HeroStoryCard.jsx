import { Link } from 'react-router-dom'
import { formatRelativeTime } from '../../utils/formatDate'

export default function HeroStoryCard({ article }) {
  if (!article) return null

  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group relative block rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 min-h-[340px]"
    >
      {article.featuredImageUrl && (
        <img
          src={article.featuredImageUrl}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-[1.02] transition-transform duration-500"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
      <div className="relative p-6 sm:p-8 flex flex-col justify-end min-h-[340px] text-white max-w-3xl">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded bg-red-600 text-[11px] font-bold uppercase tracking-wider">
            Top Story
          </span>
          <span className="text-xs text-slate-300">{article.categoryName}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight group-hover:text-red-400 transition-colors">
          {article.title}
        </h1>
        <p className="text-sm text-slate-200 line-clamp-2 mt-2">{article.summary}</p>
        <div className="mt-4 text-xs text-slate-300 flex items-center gap-3">
          <span>By {article.authorName}</span>
          <span>•</span>
          <span>{formatRelativeTime(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}
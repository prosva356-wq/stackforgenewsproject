import { Link } from 'react-router-dom'
import { Quote } from 'lucide-react'
import { formatDate } from '../../utils/formatDate'

export default function CommentaryCard({ article }) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group block rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-red-600 transition-colors"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-2">
        <Quote className="w-3.5 h-3.5" />
        <span>Commentary</span>
      </div>
      <h3 className="font-bold text-base leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
        {article.title}
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-2">{article.summary}</p>
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
        <span className="font-medium text-slate-700 dark:text-slate-300">{article.authorName}</span>
        <span>{formatDate(article.publishedAt)}</span>
      </div>
    </Link>
  )
}
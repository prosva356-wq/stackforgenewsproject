import { Link } from 'react-router-dom'
import { Radio } from 'lucide-react'
import { useArticles } from '../../hooks/useArticles'

export default function BreakingNewsTicker() {
  const { articles } = useArticles({ breaking: true, size: 5 })

  if (!articles || articles.length === 0) return null

  return (
    <div className="bg-red-700 text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 overflow-x-auto">
        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider bg-white text-red-700 px-2 py-0.5 rounded shrink-0">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          Breaking
        </span>
        <div className="flex items-center gap-6 whitespace-nowrap">
          {articles.map((item) => (
            <Link
              key={item.articleId}
              to={`/articles/${item.slug}`}
              className="hover:underline font-medium"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
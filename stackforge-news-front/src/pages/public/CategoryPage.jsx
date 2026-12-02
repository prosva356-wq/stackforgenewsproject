import { useParams } from 'react-router-dom'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import ArticleCard from '../../components/news/ArticleCard'
import { useEdition } from '../../context/EditionContext'
import { useArticles } from '../../hooks/useArticles'

export default function CategoryPage() {
  const { slug } = useParams()
  const { editionId } = useEdition()
  const { articles, loading, error } = useArticles({ editionId, category: slug, size: 24 })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold capitalize border-b border-slate-200 dark:border-slate-800 pb-3">
        {slug}
      </h1>
      <ErrorBanner message={error} />
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.articleId} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No articles found in this category.</p>
      )}
    </div>
  )
}
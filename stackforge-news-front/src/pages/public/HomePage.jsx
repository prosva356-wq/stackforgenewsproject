import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { podcastApi } from '../../api/podcastApi'
import { videoApi } from '../../api/videoApi'
import AdSlot from '../../components/ads/AdSlot'
import ErrorBanner from '../../components/common/ErrorBanner'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import PodcastCard from '../../components/media/PodcastCard'
import ShortsCarousel from '../../components/media/ShortsCarousel'
import ArticleCard from '../../components/news/ArticleCard'
import CommentaryCard from '../../components/news/CommentaryCard'
import HeroStoryCard from '../../components/news/HeroStoryCard'
import TrendingTopicsBar from '../../components/news/TrendingTopicsBar'
import { useEdition } from '../../context/EditionContext'
import { useArticles } from '../../hooks/useArticles'

export default function HomePage() {
  const { editionId } = useEdition()
  const { articles: topStories, loading, error } = useArticles({ editionId, topStory: true, size: 7 })
  const { articles: commentaries } = useArticles({ editionId, contentType: 'commentary', size: 3 })
  const [shorts, setShorts] = useState([])
  const [podcasts, setPodcasts] = useState([])

  useEffect(() => {
    videoApi.getVideos({ videoType: 'short', size: 8 })
      .then((res) => setShorts(res?.content ?? res ?? []))
      .catch(() => {})
    podcastApi.getAll()
      .then((res) => setPodcasts(Array.isArray(res) ? res.slice(0, 3) : []))
      .catch(() => {})
  }, [])

  const hero = topStories[0]
  const restStories = topStories.slice(1)

  return (
    <div className="space-y-10">
      <AdSlot placement="top_banner" />
      <TrendingTopicsBar />
      <ErrorBanner message={error} />

      {loading ? (
        <LoadingSkeleton variant="hero" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <HeroStoryCard article={hero} />
          </div>
          <aside className="space-y-4">
            <AdSlot placement="sidebar" />
          </aside>
        </div>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl font-extrabold tracking-tight">Top Stories</h2>
        </div>
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : restStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restStories.map((article) => (
              <ArticleCard key={article.articleId} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">No articles published yet for this edition.</p>
        )}
      </section>

      {shorts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="text-xl font-extrabold tracking-tight">Shorts</h2>
            <Link to="/watch" className="text-xs font-semibold text-red-600 hover:underline">
              View All
            </Link>
          </div>
          <ShortsCarousel videos={shorts} />
        </section>
      )}

      {commentaries.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="text-xl font-extrabold tracking-tight">Commentary &amp; Analysis</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commentaries.map((item) => (
              <CommentaryCard key={item.articleId} article={item} />
            ))}
          </div>
        </section>
      )}

      {podcasts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h2 className="text-xl font-extrabold tracking-tight">Podcasts</h2>
            <Link to="/podcasts" className="text-xs font-semibold text-red-600 hover:underline">
              All Shows
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {podcasts.map((podcast) => (
              <PodcastCard key={podcast.podcastId} podcast={podcast} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
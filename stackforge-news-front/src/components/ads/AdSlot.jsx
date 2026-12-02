import { ExternalLink } from 'lucide-react'
import { adApi } from '../../api/adApi'
import { useEdition } from '../../context/EditionContext'
import { useAds } from '../../hooks/useAds'

const PLACEMENT_STYLES = {
  top_banner: 'w-full max-w-5xl mx-auto h-24 sm:h-28',
  sidebar: 'w-full h-64',
  in_article: 'w-full my-6 h-32',
  between_sections: 'w-full my-6 h-28',
  footer: 'w-full max-w-5xl mx-auto h-24',
}

export default function AdSlot({ placement = 'top_banner', className = '' }) {
  const { editionId } = useEdition()
  const { ads } = useAds(placement, editionId)

  if (!ads || ads.length === 0) return null
  const ad = ads[0]

  const handleClick = () => {
    adApi.trackClick(ad.adId).catch(() => {})
  }

  return (
    <div className={`relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 ${PLACEMENT_STYLES[placement] || ''} ${className}`}>
      <a
        href={ad.targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="block w-full h-full group relative"
      >
        <img
          src={ad.imageUrl}
          alt={ad.title || ad.advertiserName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
        />
        <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-slate-900/75 text-white">
          Sponsored <ExternalLink className="w-2.5 h-2.5" />
        </span>
      </a>
    </div>
  )
}
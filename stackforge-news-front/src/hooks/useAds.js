import { useEffect, useState } from 'react'
import { adApi } from '../api/adApi'

export function useAds(placement, editionId = null) {
  const [ads, setAds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    const params = {}
    if (placement) params.placement = placement
    if (editionId) params.editionId = editionId
    adApi.getActiveAds(params)
      .then((res) => {
        if (active) setAds(Array.isArray(res) ? res : [])
      })
      .catch(() => {
        if (active) setAds([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [placement, editionId])

  return { ads, loading }
}
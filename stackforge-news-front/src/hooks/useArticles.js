import { useEffect, useState } from 'react'
import { articleApi } from '../api/articleApi'

export function useArticles(params = {}) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const serialized = JSON.stringify(params)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    articleApi.getArticles(params)
      .then((res) => {
        if (!active) return
        setArticles(res?.content ?? res ?? [])
      })
      .catch((err) => {
        if (!active) return
        setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [serialized])

  return { articles, loading, error }
}
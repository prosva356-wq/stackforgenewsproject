import { createContext, useContext, useEffect, useState } from 'react'
import { articleApi } from '../api/articleApi'

export const EDITIONS = ['Asia', 'Singapore', 'Indonesia', 'World']

const EditionContext = createContext(null)

export function EditionProvider({ children }) {
  const [edition, setEdition] = useState(() => localStorage.getItem('sf_edition') || 'Asia')
  const [editionList, setEditionList] = useState([])

  useEffect(() => {
    articleApi.getEditions()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setEditionList(data)
        }
      })
      .catch(() => {})
  }, [])

  const selectEdition = (name) => {
    setEdition(name)
    localStorage.setItem('sf_edition', name)
  }

  const activeEditionObj = editionList.find(
    (e) => e.name?.toLowerCase() === edition.toLowerCase()
  )

  return (
    <EditionContext.Provider
      value={{
        edition,
        editionId: activeEditionObj?.editionId ?? null,
        editions: editionList.length > 0 ? editionList.map((e) => e.name) : EDITIONS,
        selectEdition,
      }}
    >
      {children}
    </EditionContext.Provider>
  )
}

export function useEdition() {
  const ctx = useContext(EditionContext)
  if (!ctx) throw new Error('useEdition must be used inside EditionProvider')
  return ctx
}
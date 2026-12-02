import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { taxonomyApi } from '../../api/taxonomyApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import ToggleSwitch from '../../components/common/ToggleSwitch'
import { useToast } from '../../context/ToastContext'

export default function ManageTaxonomyPage() {
  const { addToast } = useToast()
  const [tab, setTab] = useState('categories')
  const [categories, setCategories] = useState([])
  const [editions, setEditions] = useState([])
  const [tags, setTags] = useState([])
  const [error, setError] = useState(null)

  const [catForm, setCatForm] = useState({ name: '', slug: '', parentCategoryId: '' })
  const [edForm, setEdForm] = useState({ name: '', regionCode: '' })
  const [tagForm, setTagForm] = useState({ name: '', isTrending: false })

  const load = async () => {
    try {
      const [c, e, t] = await Promise.all([
        taxonomyApi.getCategories(),
        taxonomyApi.getEditions(),
        taxonomyApi.getTags(false),
      ])
      setCategories(c || [])
      setEditions(e || [])
      setTags(t || [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <h1 className="text-2xl font-extrabold">Taxonomy Control</h1>
        <div className="flex gap-2">
          {['categories', 'editions', 'tags'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize ${
                tab === t ? 'bg-red-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ErrorBanner message={error} />

      {tab === 'categories' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await taxonomyApi.createCategory({
                ...catForm,
                parentCategoryId: catForm.parentCategoryId ? Number(catForm.parentCategoryId) : null,
              })
              addToast('Category added')
              setCatForm({ name: '', slug: '', parentCategoryId: '' })
              load()
            }}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs"
          >
            <input required placeholder="Category Name" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <input required placeholder="Slug" value={catForm.slug} onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <select value={catForm.parentCategoryId} onChange={(e) => setCatForm({ ...catForm, parentCategoryId: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
              <option value="">Top-Level Category</option>
              {categories.map((c) => <option key={c.categoryId} value={c.categoryId}>Parent: {c.name}</option>)}
            </select>
            <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Add Category</button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
            {categories.map((c) => {
              const parent = categories.find((p) => p.categoryId === c.parentCategoryId)
              return (
                <div key={c.categoryId} className="p-4 flex items-center justify-between">
                  <div>
                    <span className="font-semibold">{c.name}</span>{' '}
                    <span className="text-slate-500 font-mono">/{c.slug}</span>
                    {parent && <span className="ml-2 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">Sub of {parent.name}</span>}
                  </div>
                  <button type="button" onClick={async () => { await taxonomyApi.deleteCategory(c.categoryId); addToast('Category deleted'); load() }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'editions' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await taxonomyApi.createEdition(edForm)
              addToast('Edition added')
              setEdForm({ name: '', regionCode: '' })
              load()
            }}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs"
          >
            <input required placeholder="Edition Name (e.g. Malaysia)" value={edForm.name} onChange={(e) => setEdForm({ ...edForm, name: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <input required placeholder="Region Code (e.g. MY)" value={edForm.regionCode} onChange={(e) => setEdForm({ ...edForm, regionCode: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Add Edition</button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
            {editions.map((ed) => (
              <div key={ed.editionId} className="p-4 flex items-center justify-between">
                <div><span className="font-semibold">{ed.name}</span> <span className="ml-2 font-mono text-slate-500">({ed.regionCode})</span></div>
                <button type="button" onClick={async () => { await taxonomyApi.deleteEdition(ed.editionId); addToast('Edition deleted'); load() }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'tags' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await taxonomyApi.createTag(tagForm)
              addToast('Tag added')
              setTagForm({ name: '', isTrending: false })
              load()
            }}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center gap-3 text-xs"
          >
            <input required placeholder="Tag Name" value={tagForm.name} onChange={(e) => setTagForm({ ...tagForm, name: e.target.value })} className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <label className="inline-flex items-center gap-2 font-semibold">
              <ToggleSwitch checked={tagForm.isTrending} onChange={(v) => setTagForm({ ...tagForm, isTrending: v })} /> Trending
            </label>
            <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Add Tag</button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
            {tags.map((t) => (
              <div key={t.tagId} className="p-4 flex items-center justify-between">
                <span className="font-semibold">#{t.name}</span>
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2">
                    <span className="text-slate-500">Trending</span>
                    <ToggleSwitch
                      checked={t.isTrending}
                      onChange={async () => {
                        await taxonomyApi.toggleTrending(t.tagId)
                        setTags((prev) => prev.map((x) => (x.tagId === t.tagId ? { ...x, isTrending: !x.isTrending } : x)))
                        addToast(`Updated #${t.name}`)
                      }}
                    />
                  </label>
                  <button type="button" onClick={async () => { await taxonomyApi.deleteTag(t.tagId); addToast('Tag deleted'); load() }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
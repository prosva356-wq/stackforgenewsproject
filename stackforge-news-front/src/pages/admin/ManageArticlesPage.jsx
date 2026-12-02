import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Edit3, Plus, Trash2, X } from 'lucide-react'
import { adminUserApi } from '../../api/adminUserApi'
import { articleApi } from '../../api/articleApi'
import { taxonomyApi } from '../../api/taxonomyApi'
import ConfirmModal from '../../components/common/ConfirmModal'
import ErrorBanner from '../../components/common/ErrorBanner'
import S3FileUploader from '../../components/common/S3FileUploader'
import ToggleSwitch from '../../components/common/ToggleSwitch'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/formatDate'

const CONTENT_TYPES = ['news', 'commentary', 'explainer', 'visual_story', 'live_blog', 'sponsored']
const STATUSES = ['draft', 'published', 'archived']

const EMPTY_FORM = {
  title: '',
  slug: '',
  summary: '',
  content: '',
  contentType: 'news',
  featuredImageUrl: '',
  featuredImageKey: '',
  categoryId: '',
  authorId: '',
  status: 'published',
  isTopStory: false,
  isBreaking: false,
  editionIds: [],
  tagNames: [],
}

export default function ManageArticlesPage() {
  const { addToast } = useToast()
  const [searchParams] = useSearchParams()
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [editions, setEditions] = useState([])
  const [authors, setAuthors] = useState([])
  const [tags, setTags] = useState([])
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    editionId: '',
    category: '',
    contentType: '',
    status: '',
  })
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const loadMeta = async () => {
    try {
      const [cats, eds, auths, tgs] = await Promise.all([
        taxonomyApi.getCategories(),
        taxonomyApi.getEditions(),
        adminUserApi.getAuthors(),
        taxonomyApi.getTags(false),
      ])
      setCategories(cats || [])
      setEditions(eds || [])
      setAuthors(auths || [])
      setTags(tgs || [])
    } catch (err) {
      setError(err.message)
    }
  }

  const loadArticles = async () => {
    try {
      const params = { page, size: 10 }
      if (filters.search) params.search = filters.search
      if (filters.editionId) params.editionId = filters.editionId
      if (filters.category) params.category = filters.category
      if (filters.contentType) params.contentType = filters.contentType
      if (filters.status) params.status = filters.status
      const res = await articleApi.getAdminArticles(params)
      setArticles(res?.content ?? [])
      setTotalPages(Math.max(1, res?.totalPages ?? 1))
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { loadMeta() }, [])
  useEffect(() => { loadArticles() }, [page, filters])

  const autoSlug = (title) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  const openCreate = () => {
    setEditingId(null)
    setForm({
      ...EMPTY_FORM,
      categoryId: categories[0]?.categoryId || '',
      authorId: authors[0]?.authorId || '',
      editionIds: editions.map((e) => e.editionId),
    })
    setModalOpen(true)
  }

  const openEdit = async (summary) => {
    try {
      const detail = await articleApi.getBySlug(summary.slug)
      setEditingId(detail.articleId)
      setForm({
        title: detail.title,
        slug: detail.slug,
        summary: detail.summary,
        content: detail.content,
        contentType: detail.contentType,
        featuredImageUrl: detail.featuredImageUrl || '',
        featuredImageKey: detail.featuredImageKey || '',
        categoryId: detail.categoryId,
        authorId: detail.authorId,
        status: detail.status,
        isTopStory: Boolean(detail.isTopStory),
        isBreaking: Boolean(detail.isBreaking),
        editionIds: editions
          .filter((e) => detail.editions?.includes(e.name))
          .map((e) => e.editionId),
        tagNames: detail.tags || [],
      })
      setModalOpen(true)
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...form,
        categoryId: Number(form.categoryId),
        authorId: Number(form.authorId),
      }
      if (editingId) {
        await articleApi.update(editingId, payload)
        addToast('Article updated successfully')
      } else {
        await articleApi.create(payload)
        addToast('Article created successfully')
      }
      setModalOpen(false)
      loadArticles()
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await articleApi.remove(deleteTarget.articleId)
      addToast('Article & S3 image deleted')
      setDeleteTarget(null)
      loadArticles()
    } catch (err) {
      addToast(err.message, 'error')
    } finally {
      setDeleting(false)
    }
  }

  const toggleSelection = (list, value) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold">Articles Control</h1>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
        >
          <Plus className="w-4 h-4" /> Create Article
        </button>
      </div>

      <ErrorBanner message={error} />

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <input
          type="search"
          placeholder="Search title..."
          value={filters.search}
          onChange={(e) => { setPage(0); setFilters({ ...filters, search: e.target.value }) }}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
        />
        <select
          value={filters.editionId}
          onChange={(e) => { setPage(0); setFilters({ ...filters, editionId: e.target.value }) }}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
        >
          <option value="">All Editions</option>
          {editions.map((ed) => <option key={ed.editionId} value={ed.editionId}>{ed.name}</option>)}
        </select>
        <select
          value={filters.category}
          onChange={(e) => { setPage(0); setFilters({ ...filters, category: e.target.value }) }}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
        >
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c.categoryId} value={c.slug}>{c.name}</option>)}
        </select>
        <select
          value={filters.contentType}
          onChange={(e) => { setPage(0); setFilters({ ...filters, contentType: e.target.value }) }}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
        >
          <option value="">All Content Types</option>
          {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select
          value={filters.status}
          onChange={(e) => { setPage(0); setFilters({ ...filters, status: e.target.value }) }}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
            <tr>
              <th className="px-4 py-3">Article</th>
              <th className="px-4 py-3">Category / Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Flags</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {articles.map((a) => (
              <tr key={a.articleId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="px-4 py-3 max-w-xs">
                  <p className="font-semibold truncate">{a.title}</p>
                  <p className="text-[11px] text-slate-500 truncate">{a.authorName} • /{a.slug}</p>
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium">{a.categoryName}</span>
                  <span className="block text-[11px] text-slate-500">{a.contentType}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    a.status === 'published' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : a.status === 'draft' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}>
                    {a.status}
                  </span>
                </td>
                <td className="px-4 py-3 space-x-1">
                  {a.isBreaking && <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">BREAKING</span>}
                  {a.isTopStory && <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">TOP</span>}
                </td>
                <td className="px-4 py-3 text-slate-500">{formatDate(a.publishedAt)}</td>
                <td className="px-4 py-3 text-right space-x-1">
                  <button type="button" onClick={() => openEdit(a)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(a)} className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Page {page + 1} of {totalPages}</span>
        <div className="flex gap-2">
          <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40">Prev</button>
          <button type="button" disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40">Next</button>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full p-6 space-y-4 my-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="font-bold text-lg">{editingId ? 'Edit Article' : 'Create Article'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1">Title</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value, slug: editingId ? form.slug : autoSlug(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Slug</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Category</label>
                <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                  {categories.map((c) => <option key={c.categoryId} value={c.categoryId}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Author</label>
                <select required value={form.authorId} onChange={(e) => setForm({ ...form, authorId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                  {authors.map((a) => <option key={a.authorId} value={a.authorId}>{a.fullName}</option>)}
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Content Type</label>
                <select value={form.contentType} onChange={(e) => setForm({ ...form, contentType: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                  {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="text-xs">
              <label className="font-semibold block mb-1">Summary</label>
              <input required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            </div>

            <div className="text-xs">
              <label className="font-semibold block mb-1">Content</label>
              <textarea required rows={5} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            </div>

            <S3FileUploader
              folder="articles"
              accept="image/*"
              label="Featured Image (S3 / R2)"
              valueUrl={form.featuredImageUrl}
              valueKey={form.featuredImageKey}
              onUploaded={({ url, s3Key }) => setForm((f) => ({ ...f, featuredImageUrl: url, featuredImageKey: s3Key }))}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1.5">Editions</label>
                <div className="flex flex-wrap gap-2">
                  {editions.map((ed) => (
                    <label key={ed.editionId} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={form.editionIds.includes(ed.editionId)} onChange={() => setForm({ ...form, editionIds: toggleSelection(form.editionIds, ed.editionId) })} />
                      {ed.name}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="font-semibold block mb-1.5">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <label key={t.tagId} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
                      <input type="checkbox" checked={form.tagNames.includes(t.name)} onChange={() => setForm({ ...form, tagNames: toggleSelection(form.tagNames, t.name) })} />
                      #{t.name}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs pt-2">
              <label className="inline-flex items-center gap-2 font-semibold">
                <ToggleSwitch checked={form.isTopStory} onChange={(v) => setForm({ ...form, isTopStory: v })} /> Top Story
              </label>
              <label className="inline-flex items-center gap-2 font-semibold">
                <ToggleSwitch checked={form.isBreaking} onChange={(v) => setForm({ ...form, isBreaking: v })} /> Breaking News
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">Save Article</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Article"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This will also remove its featured image from S3.`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
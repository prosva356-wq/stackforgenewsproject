import { useEffect, useState } from 'react'
import { Edit3, Plus, Trash2, X } from 'lucide-react'
import { adApi } from '../../api/adApi'
import { taxonomyApi } from '../../api/taxonomyApi'
import ConfirmModal from '../../components/common/ConfirmModal'
import ErrorBanner from '../../components/common/ErrorBanner'
import S3FileUploader from '../../components/common/S3FileUploader'
import ToggleSwitch from '../../components/common/ToggleSwitch'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/formatDate'

const PLACEMENTS = ['top_banner', 'sidebar', 'in_article', 'between_sections', 'footer']

const EMPTY_AD = {
  title: '',
  advertiserName: '',
  imageUrl: '',
  imageS3Key: '',
  targetUrl: '',
  placement: 'top_banner',
  editionId: '',
  categoryId: '',
  startDate: new Date().toISOString().slice(0, 16),
  endDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 16),
  isActive: true,
}

export default function ManageAdsPage() {
  const { addToast } = useToast()
  const [ads, setAds] = useState([])
  const [editions, setEditions] = useState([])
  const [categories, setCategories] = useState([])
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_AD)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const load = async () => {
    try {
      const [adsRes, edsRes, catsRes] = await Promise.all([
        adApi.getAllAdmin(),
        taxonomyApi.getEditions(),
        taxonomyApi.getCategories(),
      ])
      setAds(adsRes || [])
      setEditions(edsRes || [])
      setCategories(catsRes || [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_AD)
    setModalOpen(true)
  }

  const openEdit = (ad) => {
    setEditingId(ad.adId)
    setForm({
      title: ad.title,
      advertiserName: ad.advertiserName,
      imageUrl: ad.imageUrl || '',
      imageS3Key: ad.imageS3Key || '',
      targetUrl: ad.targetUrl,
      placement: ad.placement,
      editionId: ad.editionId || '',
      categoryId: ad.categoryId || '',
      startDate: ad.startDate ? ad.startDate.slice(0, 16) : '',
      endDate: ad.endDate ? ad.endDate.slice(0, 16) : '',
      isActive: Boolean(ad.isActive),
    })
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...form,
        editionId: form.editionId ? Number(form.editionId) : null,
        categoryId: form.categoryId ? Number(form.categoryId) : null,
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate).toISOString(),
      }
      if (editingId) {
        await adApi.update(editingId, payload)
        addToast('Ad campaign updated')
      } else {
        await adApi.create(payload)
        addToast('Ad campaign created')
      }
      setModalOpen(false)
      load()
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const toggleActive = async (ad) => {
    try {
      await adApi.update(ad.adId, {
        title: ad.title,
        advertiserName: ad.advertiserName,
        imageUrl: ad.imageUrl,
        imageS3Key: ad.imageS3Key,
        targetUrl: ad.targetUrl,
        placement: ad.placement,
        editionId: ad.editionId,
        categoryId: ad.categoryId,
        startDate: ad.startDate,
        endDate: ad.endDate,
        isActive: !ad.isActive,
      })
      setAds((prev) => prev.map((x) => (x.adId === ad.adId ? { ...x, isActive: !x.isActive } : x)))
      addToast(`Campaign "${ad.title}" ${!ad.isActive ? 'activated' : 'paused'}`)
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    await adApi.remove(deleteTarget.adId)
    addToast('Ad campaign deleted')
    setDeleteTarget(null)
    load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Advertisements Control</h1>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">
          <Plus className="w-4 h-4" /> Create Campaign
        </button>
      </div>

      <ErrorBanner message={error} />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
            <tr>
              <th className="px-4 py-3">Banner</th>
              <th className="px-4 py-3">Advertiser</th>
              <th className="px-4 py-3">Placement</th>
              <th className="px-4 py-3">Schedule</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Impr / Clicks / CTR</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ads.map((ad) => {
              const ctr = ad.impressionsCount > 0 ? ((ad.clicksCount / ad.impressionsCount) * 100).toFixed(2) : '0.00'
              return (
                <tr key={ad.adId}>
                  <td className="px-4 py-3">
                    <img src={ad.imageUrl} alt={ad.title} className="w-20 h-10 object-cover rounded border border-slate-200 dark:border-slate-700" />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{ad.title}</p>
                    <p className="text-[11px] text-slate-500">{ad.advertiserName}</p>
                  </td>
                  <td className="px-4 py-3 font-mono">{ad.placement}</td>
                  <td className="px-4 py-3 text-[11px] text-slate-500">
                    {formatDate(ad.startDate)} → {formatDate(ad.endDate)}
                  </td>
                  <td className="px-4 py-3">
                    <ToggleSwitch checked={ad.isActive} onChange={() => toggleActive(ad)} />
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {ad.impressionsCount} / {ad.clicksCount} ({ctr}%)
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button type="button" onClick={() => openEdit(ad)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><Edit3 className="w-4 h-4" /></button>
                    <button type="button" onClick={() => setDeleteTarget(ad)} className="p-1.5 rounded hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="font-bold text-lg">{editingId ? 'Edit Campaign' : 'Create Campaign'}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <input required placeholder="Campaign Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <input required placeholder="Advertiser Name" value={form.advertiserName} onChange={(e) => setForm({ ...form, advertiserName: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <input required placeholder="Target URL (https://...)" value={form.targetUrl} onChange={(e) => setForm({ ...form, targetUrl: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <select value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                {PLACEMENTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <select value={form.editionId} onChange={(e) => setForm({ ...form, editionId: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                <option value="">All Editions</option>
                {editions.map((ed) => <option key={ed.editionId} value={ed.editionId}>{ed.name}</option>)}
              </select>
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c.categoryId} value={c.categoryId}>{c.name}</option>)}
              </select>
              <input type="datetime-local" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <input type="datetime-local" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            </div>

            <S3FileUploader
              folder="ads"
              accept="image/*"
              label="Upload Ad Banner to S3 / R2"
              valueUrl={form.imageUrl}
              valueKey={form.imageS3Key}
              onUploaded={({ url, s3Key }) => setForm((f) => ({ ...f, imageUrl: url, imageS3Key: s3Key }))}
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">Save Campaign</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Ad Campaign"
        message={`Delete "${deleteTarget?.title}"?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
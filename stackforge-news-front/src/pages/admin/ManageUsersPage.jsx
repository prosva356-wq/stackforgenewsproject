import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { adminUserApi } from '../../api/adminUserApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import S3FileUploader from '../../components/common/S3FileUploader'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/formatDate'

export default function ManageUsersPage() {
  const { addToast } = useToast()
  const [tab, setTab] = useState('authors')
  const [authors, setAuthors] = useState([])
  const [users, setUsers] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [newsletterFilter, setNewsletterFilter] = useState('')
  const [error, setError] = useState(null)

  const [authorForm, setAuthorForm] = useState({
    fullName: '', roleTitle: '', bio: '', profileImageUrl: '', profileImageKey: '',
  })

  const load = async () => {
    try {
      const [a, u, s] = await Promise.all([
        adminUserApi.getAuthors(),
        adminUserApi.getUsers(),
        adminUserApi.getSubscribers(newsletterFilter),
      ])
      setAuthors(a || [])
      setUsers(u || [])
      setSubscribers(s || [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { load() }, [newsletterFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <h1 className="text-2xl font-extrabold">Authors, Users &amp; Subscribers</h1>
        <div className="flex gap-2">
          {['authors', 'users', 'newsletters'].map((t) => (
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

      {tab === 'authors' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await adminUserApi.createAuthor(authorForm)
              addToast('Author added')
              setAuthorForm({ fullName: '', roleTitle: '', bio: '', profileImageUrl: '', profileImageKey: '' })
              load()
            }}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs"
          >
            <h2 className="font-bold text-sm">Add Journalist / Columnist</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input required placeholder="Full Name" value={authorForm.fullName} onChange={(e) => setAuthorForm({ ...authorForm, fullName: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
              <input required placeholder="Role Title (e.g. Senior Correspondent)" value={authorForm.roleTitle} onChange={(e) => setAuthorForm({ ...authorForm, roleTitle: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            </div>
            <textarea placeholder="Bio" rows={2} value={authorForm.bio} onChange={(e) => setAuthorForm({ ...authorForm, bio: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
            <S3FileUploader folder="authors" accept="image/*" label="Upload Author Avatar" valueUrl={authorForm.profileImageUrl} valueKey={authorForm.profileImageKey} onUploaded={({ url, s3Key }) => setAuthorForm((f) => ({ ...f, profileImageUrl: url, profileImageKey: s3Key }))} />
            <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">Add Author</button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800 text-xs">
            {authors.map((a) => (
              <div key={a.authorId} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {a.profileImageUrl && <img src={a.profileImageUrl} alt={a.fullName} className="w-10 h-10 rounded-full object-cover" />}
                  <div>
                    <p className="font-semibold">{a.fullName} <span className="text-slate-500">({a.roleTitle})</span></p>
                    <p className="text-slate-500 line-clamp-1">{a.bio}</p>
                  </div>
                </div>
                <button type="button" onClick={async () => { await adminUserApi.deleteAuthor(a.authorId); addToast('Author deleted'); load() }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u.userId}>
                  <td className="px-4 py-3 font-semibold">{u.fullName}</td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      onChange={async (e) => {
                        await adminUserApi.updateUserRole(u.userId, e.target.value)
                        setUsers((prev) => prev.map((x) => (x.userId === u.userId ? { ...x, role: e.target.value } : x)))
                        addToast(`Updated ${u.email} to ${e.target.value}`)
                      }}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-semibold"
                    >
                      <option value="USER">USER</option>
                      <option value="EDITOR">EDITOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'newsletters' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs">
            <label className="font-semibold">Filter by Type:</label>
            <select value={newsletterFilter} onChange={(e) => setNewsletterFilter(e.target.value)} className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950">
              <option value="">All Newsletters</option>
              <option value="daily_digest">daily_digest</option>
              <option value="asia_weekly">asia_weekly</option>
              <option value="business_brief">business_brief</option>
            </select>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Newsletter Type</th>
                  <th className="px-4 py-3">Subscribed At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {subscribers.map((s) => (
                  <tr key={s.subscriptionId}>
                    <td className="px-4 py-3 font-semibold">{s.email}</td>
                    <td className="px-4 py-3 font-mono">{s.newsletterType}</td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(s.subscribedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
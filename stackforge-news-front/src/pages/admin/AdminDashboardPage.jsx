import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Eye, FileText, Mail, MousePointerClick, Radio, Users } from 'lucide-react'
import { adApi } from '../../api/adApi'
import { adminUserApi } from '../../api/adminUserApi'
import { articleApi } from '../../api/articleApi'
import ErrorBanner from '../../components/common/ErrorBanner'
import ToggleSwitch from '../../components/common/ToggleSwitch'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/formatDate'

export default function AdminDashboardPage() {
  const { addToast } = useToast()
  const [articles, setArticles] = useState([])
  const [ads, setAds] = useState([])
  const [users, setUsers] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [error, setError] = useState(null)

  const loadAll = async () => {
    try {
      const [artRes, adsRes, usersRes, subRes] = await Promise.all([
        articleApi.getAdminArticles({ size: 50 }),
        adApi.getAllAdmin(),
        adminUserApi.getUsers(),
        adminUserApi.getSubscribers(),
      ])
      setArticles(artRes?.content ?? [])
      setAds(Array.isArray(adsRes) ? adsRes : [])
      setUsers(Array.isArray(usersRes) ? usersRes : [])
      setSubscribers(Array.isArray(subRes) ? subRes : [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { loadAll() }, [])

  const totalImpressions = ads.reduce((sum, a) => sum + (a.impressionsCount || 0), 0)
  const totalClicks = ads.reduce((sum, a) => sum + (a.clicksCount || 0), 0)
  const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00'
  const breakingCount = articles.filter((a) => a.isBreaking).length

  const categoryChartData = Object.entries(
    articles.reduce((acc, a) => {
      const cat = a.categoryName || 'Uncategorized'
      acc[cat] = (acc[cat] || 0) + 1
      return acc
    }, {})
  ).map(([name, count]) => ({ name, count }))

  const adChartData = ads.slice(0, 8).map((a) => ({
    name: a.title.length > 14 ? a.title.slice(0, 14) + '…' : a.title,
    impressions: a.impressionsCount || 0,
    clicks: a.clicksCount || 0,
  }))

  const handleQuickToggle = async (summary, field) => {
    try {
      const detail = await articleApi.getBySlug(summary.slug)
      const payload = {
        title: detail.title,
        slug: detail.slug,
        summary: detail.summary,
        content: detail.content,
        contentType: detail.contentType,
        featuredImageUrl: detail.featuredImageUrl,
        featuredImageKey: detail.featuredImageKey,
        categoryId: detail.categoryId,
        authorId: detail.authorId,
        status: detail.status,
        isTopStory: field === 'isTopStory' ? !detail.isTopStory : detail.isTopStory,
        isBreaking: field === 'isBreaking' ? !detail.isBreaking : detail.isBreaking,
      }
      await articleApi.update(detail.articleId, payload)
      setArticles((prev) =>
        prev.map((a) => (a.articleId === summary.articleId ? { ...a, [field]: !a[field] } : a))
      )
      addToast(`Updated ${field} for "${summary.title}"`)
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const kpis = [
    { label: 'Total Articles', value: articles.length, icon: FileText, color: 'text-blue-600' },
    { label: 'Active Breaking', value: breakingCount, icon: Radio, color: 'text-red-600' },
    { label: 'Ad Impressions', value: totalImpressions.toLocaleString(), icon: Eye, color: 'text-amber-600' },
    { label: 'Ad Clicks / CTR', value: `${totalClicks} (${ctr}%)`, icon: MousePointerClick, color: 'text-emerald-600' },
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-indigo-600' },
    { label: 'Newsletter Subs', value: subscribers.length, icon: Mail, color: 'text-purple-600' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Dashboard Overview</h1>
          <p className="text-xs text-slate-500 mt-0.5">Real-time editorial, ad performance, and audience metrics</p>
        </div>
        <Link
          to="/admin/articles"
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
        >
          + New Article
        </Link>
      </div>

      <ErrorBanner message={error} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <div key={kpi.label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
              <p className="text-xl font-extrabold">{kpi.value}</p>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="font-bold text-sm">Articles by Category</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33415533" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="font-bold text-sm">Ad Impressions vs. Clicks</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33415533" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="impressions" stroke="#2563eb" fill="#2563eb33" />
                <Area type="monotone" dataKey="clicks" stroke="#10b981" fill="#10b98133" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Action Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-bold text-sm">Latest 5 Articles</h2>
            <Link to="/admin/articles" className="text-xs text-red-600 font-semibold hover:underline">Manage All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Breaking</th>
                  <th className="px-4 py-3">Top Story</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {articles.slice(0, 5).map((a) => (
                  <tr key={a.articleId}>
                    <td className="px-4 py-3">
                      <p className="font-semibold line-clamp-1">{a.title}</p>
                      <p className="text-[11px] text-slate-500">{a.categoryName} • {formatDate(a.publishedAt)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <ToggleSwitch checked={a.isBreaking} onChange={() => handleQuickToggle(a, 'isBreaking')} label="Breaking" />
                    </td>
                    <td className="px-4 py-3">
                      <ToggleSwitch checked={a.isTopStory} onChange={() => handleQuickToggle(a, 'isTopStory')} label="Top Story" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-bold text-sm">Active Ad Campaigns</h2>
            <Link to="/admin/ads" className="text-xs text-red-600 font-semibold hover:underline">Manage Ads</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Campaign</th>
                  <th className="px-4 py-3">Placement</th>
                  <th className="px-4 py-3">Impr / Clicks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ads.filter((ad) => ad.isActive).slice(0, 5).map((ad) => (
                  <tr key={ad.adId}>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{ad.title}</p>
                      <p className="text-[11px] text-slate-500">{ad.advertiserName}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">{ad.placement}</span>
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {ad.impressionsCount} / {ad.clicksCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
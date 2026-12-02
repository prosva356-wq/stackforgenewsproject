import { useState } from 'react'
import { Mail } from 'lucide-react'
import { newsletterApi } from '../../api/newsletterApi'
import { useAuth } from '../../context/AuthContext'
import AdSlot from '../ads/AdSlot'

export default function Footer() {
  const { isAuthenticated } = useAuth()
  const [email, setEmail] = useState('')
  const [newsletterType, setNewsletterType] = useState('daily_digest')
  const [status, setStatus] = useState('')

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      setStatus('Please sign in first to subscribe to newsletters.')
      return
    }
    try {
      await newsletterApi.subscribe({ email, newsletterType })
      setStatus('Subscribed successfully!')
      setEmail('')
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        <AdSlot placement="footer" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-600 text-white font-black px-2 py-0.5 rounded text-sm">STACKFORGE</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">NEWS</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Trusted Asia &amp; World breaking news, in-depth analysis, podcasts, and visual stories.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <label className="text-sm font-semibold flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-red-600" />
              Subscribe to Newsletters
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <select
                value={newsletterType}
                onChange={(e) => setNewsletterType(e.target.value)}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="daily_digest">Daily Digest</option>
                <option value="asia_weekly">Asia Weekly</option>
                <option value="business_brief">Business Brief</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
              >
                Subscribe
              </button>
            </div>
            {status && <p className="text-xs text-slate-600 dark:text-slate-300">{status}</p>}
          </form>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} STACKFORGE News. All rights reserved.</span>
          <span>Powered by Spring Boot + React + PostgreSQL + AWS S3</span>
        </div>
      </div>
    </footer>
  )
}
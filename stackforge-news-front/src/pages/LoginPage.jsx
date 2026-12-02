import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import ErrorBanner from '../components/common/ErrorBanner'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, logout } = useAuth()
  const [email, setEmail] = useState('admin@stackforgenews.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const profile = await login({ email, password })
      if (profile.role !== 'ADMIN' && profile.role !== 'EDITOR') {
        logout()
        setError('Access denied: ADMIN or EDITOR role is required for the CMS.')
        return
      }
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 p-8 space-y-6 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-600 text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">STACKFORGE News CMS</h1>
            <p className="text-xs text-slate-400">Editorial &amp; Ad Control Panel</p>
          </div>
        </div>

        <ErrorBanner message={error} />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-950 focus:outline-none focus:border-red-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-950 focus:outline-none focus:border-red-600"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm disabled:opacity-50 transition-colors"
          >
            {submitting ? 'Signing in...' : 'Sign In to Control Panel'}
          </button>
        </form>
      </div>
    </div>
  )
}
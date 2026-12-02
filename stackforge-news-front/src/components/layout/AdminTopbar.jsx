import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Moon, Search, Sun } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function AdminTopbar() {
  const { user, logout } = useAuth()
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(() => localStorage.getItem('sf_theme') === 'dark')
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('sf_theme', dark ? 'dark' : 'light')
  }, [dark])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/admin/articles?search=${encodeURIComponent(query.trim())}` : '/admin/articles')
  }

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between gap-4">
      <form onSubmit={handleSearch} className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Quick search articles by title..."
          className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:border-red-600"
        />
      </form>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          aria-label="Toggle theme"
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800">
          <div className="text-right">
            <p className="text-xs font-semibold leading-tight">{user?.fullName}</p>
            <p className="text-[11px] text-slate-500 leading-tight">{user?.email}</p>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
            {user?.role}
          </span>
        </div>

        <button
          type="button"
          onClick={() => { logout(); navigate('/login') }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-red-600 hover:text-red-600 text-xs font-semibold transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}
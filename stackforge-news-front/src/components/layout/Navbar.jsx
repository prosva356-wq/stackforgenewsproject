import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bookmark, Globe, LogOut, Moon, Search, ShieldCheck, Sun, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useEdition } from '../../context/EditionContext'

export default function Navbar() {
  const { edition, editions, selectEdition } = useEdition()
  const { isAuthenticated, isAdminOrEditor, user, logout } = useAuth()
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(() => localStorage.getItem('sf_theme') === 'dark')
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('sf_theme', dark ? 'dark' : 'light')
  }, [dark])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="bg-red-600 text-white font-black tracking-tight px-2.5 py-1 rounded text-lg">
              STACKFORGE
            </span>
            <span className="hidden sm:inline font-bold text-slate-800 dark:text-slate-100 tracking-wide text-sm uppercase">
              News
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <Globe className="w-3.5 h-3.5 text-red-600" />
            <select
              value={edition}
              onChange={(e) => selectEdition(e.target.value)}
              aria-label="Select Edition"
              className="bg-transparent border border-slate-200 dark:border-slate-700 rounded px-2 py-1 focus:outline-none focus:border-red-600"
            >
              {editions.map((ed) => (
                <option key={ed} value={ed} className="bg-white dark:bg-slate-900">
                  {ed}
                </option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleSearch} className="hidden sm:flex items-center flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, topics, tags..."
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:border-red-600"
          />
        </form>

        <div className="flex items-center gap-2.5 text-sm">
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isAuthenticated ? (
            <>
              <Link
                to="/my-feed"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
              >
                <Bookmark className="w-4 h-4 text-red-600" />
                <span className="hidden sm:inline">My Feed</span>
              </Link>
              {isAdminOrEditor && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-medium hover:bg-red-700 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                title={`Sign out (${user?.fullName})`}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 hover:border-red-600 text-xs font-medium"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
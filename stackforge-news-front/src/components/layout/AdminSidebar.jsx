import { Link, NavLink } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Film,
  LayoutDashboard,
  Megaphone,
  Tags,
  Users,
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/articles', label: 'Articles', icon: FileText },
  { to: '/admin/ads', label: 'Advertisements', icon: Megaphone },
  { to: '/admin/media', label: 'Videos & Podcasts', icon: Film },
  { to: '/admin/taxonomy', label: 'Taxonomy', icon: Tags },
  { to: '/admin/users', label: 'Authors & Users', icon: Users },
]

export default function AdminSidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`sticky top-0 h-screen bg-slate-950 text-slate-200 border-r border-slate-800 flex flex-col justify-between transition-all duration-200 shrink-0 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
          {!collapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <span className="bg-red-600 text-white font-black px-2 py-0.5 rounded text-sm">SF</span>
              <span className="font-bold tracking-tight text-sm truncate">STACKFORGE CMS</span>
            </div>
          )}
          <button
            type="button"
            onClick={onToggle}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white mx-auto"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="p-2.5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {!collapsed && (
        <div className="p-4 border-t border-slate-800 space-y-2 text-[11px] text-slate-500">
          <Link
            to="/"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </Link>
          <p className="font-semibold text-slate-400">STACKFORGE News Portal</p>
          <p>Editorial Control Panel v1.0</p>
        </div>
      )}
    </aside>
  )
}
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { categoryApi } from '../../api/categoryApi'

const FALLBACK_CATEGORIES = [
  { name: 'Asia', slug: 'asia' },
  { name: 'Singapore', slug: 'singapore' },
  { name: 'World', slug: 'world' },
  { name: 'Business', slug: 'business' },
  { name: 'Tech', slug: 'tech' },
  { name: 'Commentary', slug: 'commentary' },
]

export default function CategoryNav() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES)

  useEffect(() => {
    categoryApi.getAll()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) {
          setCategories(res.filter((c) => !c.parentCategoryId))
        }
      })
      .catch(() => {})
  }, [])

  return (
    <nav className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto text-sm font-medium h-11">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `whitespace-nowrap py-2.5 border-b-2 transition-colors ${
              isActive ? 'border-red-600 text-red-600 font-semibold' : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-red-600'
            }`
          }
        >
          Latest
        </NavLink>
        {categories.map((cat) => (
          <NavLink
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className={({ isActive }) =>
              `whitespace-nowrap py-2.5 border-b-2 transition-colors ${
                isActive ? 'border-red-600 text-red-600 font-semibold' : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-red-600'
              }`
            }
          >
            {cat.name}
          </NavLink>
        ))}
        <NavLink
          to="/watch"
          className={({ isActive }) =>
            `whitespace-nowrap py-2.5 border-b-2 transition-colors ${
              isActive ? 'border-red-600 text-red-600 font-semibold' : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-red-600'
            }`
          }
        >
          Watch
        </NavLink>
        <NavLink
          to="/podcasts"
          className={({ isActive }) =>
            `whitespace-nowrap py-2.5 border-b-2 transition-colors ${
              isActive ? 'border-red-600 text-red-600 font-semibold' : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-red-600'
            }`
          }
        >
          Podcasts
        </NavLink>
      </div>
    </nav>
  )
}
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="text-center py-20 space-y-4">
      <h1 className="text-5xl font-black text-red-600">404</h1>
      <p className="text-slate-600 dark:text-slate-400">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold">
        Back to Home
      </Link>
    </div>
  )
}
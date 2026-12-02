import { Outlet } from 'react-router-dom'
import BreakingNewsTicker from './BreakingNewsTicker'
import CategoryNav from './CategoryNav'
import Footer from './Footer'
import Navbar from './Navbar'
import GlobalAudioPlayer from '../media/GlobalAudioPlayer'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <BreakingNewsTicker />
      <CategoryNav />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
      <Footer />
      <GlobalAudioPlayer />
    </div>
  )
}
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/common/ProtectedRoute'
import AdminLayout from '../components/layout/AdminLayout'
import MainLayout from '../components/layout/MainLayout'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage'
import ManageAdsPage from '../pages/admin/ManageAdsPage'
import ManageArticlesPage from '../pages/admin/ManageArticlesPage'
import ManageMediaPage from '../pages/admin/ManageMediaPage'
import ManageTaxonomyPage from '../pages/admin/ManageTaxonomyPage'
import ManageUsersPage from '../pages/admin/ManageUsersPage'
import ArticleDetailPage from '../pages/public/ArticleDetailPage'
import CategoryPage from '../pages/public/CategoryPage'
import HomePage from '../pages/public/HomePage'
import LoginPage from '../pages/public/LoginPage'
import MyFeedPage from '../pages/public/MyFeedPage'
import NotFoundPage from '../pages/public/NotFoundPage'
import PodcastsPage from '../pages/public/PodcastsPage'
import SearchPage from '../pages/public/SearchPage'
import WatchPage from '../pages/public/WatchPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/watch" element={<WatchPage />} />
          <Route path="/podcasts" element={<PodcastsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/my-feed"
            element={
              <ProtectedRoute>
                <MyFeedPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'EDITOR']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="articles" element={<ManageArticlesPage />} />
          <Route path="ads" element={<ManageAdsPage />} />
          <Route path="media" element={<ManageMediaPage />} />
          <Route path="taxonomy" element={<ManageTaxonomyPage />} />
          <Route path="users" element={<ManageUsersPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

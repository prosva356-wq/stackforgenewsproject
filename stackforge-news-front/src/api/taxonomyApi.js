import axiosClient from './axiosClient'

export const taxonomyApi = {
  // Categories
  getCategories: () => axiosClient.get('/categories'),
  createCategory: (payload) => axiosClient.post('/admin/categories', payload),
  updateCategory: (id, payload) => axiosClient.put(`/admin/categories/${id}`, payload),
  deleteCategory: (id) => axiosClient.delete(`/admin/categories/${id}`),

  // Editions
  getEditions: () => axiosClient.get('/editions'),
  createEdition: (payload) => axiosClient.post('/admin/editions', payload),
  deleteEdition: (id) => axiosClient.delete(`/admin/editions/${id}`),

  // Tags
  getTags: (trendingOnly = false) => axiosClient.get('/tags', { params: { trendingOnly } }),
  createTag: (payload) => axiosClient.post('/admin/tags', payload),
  toggleTrending: (id) => axiosClient.patch(`/admin/tags/${id}/trending`),
  deleteTag: (id) => axiosClient.delete(`/admin/tags/${id}`),
}
import axiosClient from './axiosClient'

export const articleApi = {
  getArticles: (params = {}) => axiosClient.get('/articles', { params }),
  getAdminArticles: (params = {}) => axiosClient.get('/admin/articles', { params }),
  getBySlug: (slug) => axiosClient.get(`/articles/${slug}`),
  getEditions: () => axiosClient.get('/editions'),
  getTags: (trendingOnly = false) => axiosClient.get('/tags', { params: { trendingOnly } }),
  create: (payload) => axiosClient.post('/admin/articles', payload),
  update: (id, payload) => axiosClient.put(`/admin/articles/${id}`, payload),
  remove: (id) => axiosClient.delete(`/admin/articles/${id}`),
}

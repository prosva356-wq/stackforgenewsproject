import axiosClient from './axiosClient'

export const categoryApi = {
  getAll: () => axiosClient.get('/categories'),
  create: (payload) => axiosClient.post('/admin/categories', payload),
  update: (id, payload) => axiosClient.put(`/admin/categories/${id}`, payload),
  remove: (id) => axiosClient.delete(`/admin/categories/${id}`),
}
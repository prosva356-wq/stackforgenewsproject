import axiosClient from './axiosClient'

export const adminUserApi = {
  // Authors
  getAuthors: () => axiosClient.get('/authors'),
  createAuthor: (payload) => axiosClient.post('/admin/authors', payload),
  updateAuthor: (id, payload) => axiosClient.put(`/admin/authors/${id}`, payload),
  deleteAuthor: (id) => axiosClient.delete(`/admin/authors/${id}`),

  // Users
  getUsers: () => axiosClient.get('/admin/users'),
  updateUserRole: (id, role) => axiosClient.patch(`/admin/users/${id}/role`, { role }),

  // Newsletters
  getSubscribers: (newsletterType = '') =>
    axiosClient.get('/admin/newsletters', { params: newsletterType ? { newsletterType } : {} }),
}
import axiosClient from './axiosClient'

export const podcastApi = {
  getAll: () => axiosClient.get('/podcasts'),
  getById: (id) => axiosClient.get(`/podcasts/${id}`),
  create: (payload) => axiosClient.post('/admin/podcasts', payload),
  addEpisode: (id, payload) => axiosClient.post(`/admin/podcasts/${id}/episodes`, payload),
  remove: (id) => axiosClient.delete(`/admin/podcasts/${id}`),
}
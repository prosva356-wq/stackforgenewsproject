import axiosClient from './axiosClient'

export const adApi = {
  getActiveAds: (params = {}) => axiosClient.get('/ads', { params }),
  trackClick: (id) => axiosClient.post(`/ads/${id}/click`),
  getAllAdmin: () => axiosClient.get('/admin/ads'),
  create: (payload) => axiosClient.post('/admin/ads', payload),
  update: (id, payload) => axiosClient.put(`/admin/ads/${id}`, payload),
  remove: (id) => axiosClient.delete(`/admin/ads/${id}`),
}
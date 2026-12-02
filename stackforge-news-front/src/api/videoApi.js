import axiosClient from './axiosClient'

export const videoApi = {
  getVideos: (params = {}) => axiosClient.get('/videos', { params }),
  create: (payload) => axiosClient.post('/admin/videos', payload),
  remove: (id) => axiosClient.delete(`/admin/videos/${id}`),
}
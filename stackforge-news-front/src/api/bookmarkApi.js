import axiosClient from './axiosClient'

export const bookmarkApi = {
  getMyBookmarks: () => axiosClient.get('/bookmarks'),
  addBookmark: (payload) => axiosClient.post('/bookmarks', payload),
  removeBookmark: (id) => axiosClient.delete(`/bookmarks/${id}`),
}
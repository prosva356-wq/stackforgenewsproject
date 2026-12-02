import axiosClient from './axiosClient'

export const mediaApi = {
  upload: (file, folder = 'media', onProgress) => {
    const formData = new FormData()
    formData.append('file', file)
    return axiosClient.post('/media/upload', formData, {
      params: { folder },
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (evt) => {
        if (onProgress && evt.total) {
          onProgress(Math.round((evt.loaded * 100) / evt.total))
        }
      },
    })
  },
  deleteFile: (s3Key) => axiosClient.delete('/media/delete', { params: { s3Key } }),
}
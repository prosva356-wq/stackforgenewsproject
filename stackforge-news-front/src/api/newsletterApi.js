import axiosClient from './axiosClient'

export const newsletterApi = {
  subscribe: (payload) => axiosClient.post('/newsletters/subscribe', payload),
}
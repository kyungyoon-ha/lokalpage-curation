import getLocalStorage from '@/lib/getLocalStorage'
import axios from 'axios'

const api = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = getLocalStorage('authToken')

    config.headers['Authorization'] = `Bearer ${token}`
    config.headers['x-referer'] = window.location.href

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (timeZone) {
      config.headers['Time-Zone'] = timeZone
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default api

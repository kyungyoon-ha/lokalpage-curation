import axios from 'axios'

const apiFrontend = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_FRONTEND_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_AUTHORIZATION_TOKEN}`,
    // 'Accept-Language': 'en',
  },
})

apiFrontend.interceptors.request.use(
  (config) => {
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

export default apiFrontend

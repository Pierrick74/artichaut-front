import axios from 'axios'
import { useCookies } from 'vue3-cookies'
import router from '@/router'

const { cookies } = useCookies()

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = cookies.get('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    if (error.response?.status === 401) {
      router.push({ path: '/' })
    }
    return Promise.reject(error)
  },
)

export default apiClient

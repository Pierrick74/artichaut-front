import axios from 'axios'
import router from '@/router'
import { useAuthentificationStore } from '@/stores/authentificationStore'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const store = useAuthentificationStore()
  const token = store.token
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
    const store = useAuthentificationStore()
    if (error.response?.status === 401) {
      store.removetoken
      router.push({ path: '/' })
    }
    return Promise.reject(error)
  },
)

export default apiClient

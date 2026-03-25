import { useAuthentificationStore } from '@/stores/authentificationStore'
import apiClient from './ApiService'
import { useCookies } from 'vue3-cookies'

const { cookies } = useCookies()

export const AuthentificationService = {
  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', { email, password })
    const token = response.data.token
    if (token) {
      cookies.set('token', token)
      const store = useAuthentificationStore()
      store.email = email
    }
    return response
  },
}

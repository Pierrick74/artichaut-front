import axios from 'axios'
import router from '@/router'
import { useAuthentificationStore } from '@/stores/authentificationStore'

let _store: ReturnType<typeof useAuthentificationStore> | null = null
const getStore = () => (_store ??= useAuthentificationStore())

const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: {
		'Content-Type': 'application/json',
	},
})

apiClient.interceptors.request.use((config) => {
	const token = getStore().user.token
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
		if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
			getStore().removeToken()
			router.push({ path: '/' })
		}
		return Promise.reject(error)
	},
)

export default apiClient

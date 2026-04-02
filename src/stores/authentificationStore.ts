import { AuthentificationService } from '@/service/AuthentificationService'
import { defineStore } from 'pinia'
import { useCookies } from 'vue3-cookies'

export interface User {
	token: string
	role: string
	name: string
	surname: string
	email: string
}

const { cookies } = useCookies()

const COOKIE_KEY = 'artichaut_user'

function getUserFromCookie(): User {
	const data = cookies.get(COOKIE_KEY)
	if (data && typeof data === 'object') {
		return data as User
	}
	return { token: '', role: 'CLIENT', name: '', surname: '', email: '' }
}

function saveUserToCookie(user: User) {
	cookies.set(COOKIE_KEY, JSON.stringify(user), '7d')
}

function removeUserCookie() {
	cookies.remove(COOKIE_KEY)
}

export const useAuthentificationStore = defineStore('authentification', {
	//comme le data
	state: () => ({
		user: getUserFromCookie(),
	}),
	//comme les methodes
	actions: {
		async login(email: string, password: string) {
			const response = await AuthentificationService.login(email, password)
			if (!response.data?.token) {
				throw new Error('Authentication failed')
			}
			this.user = response.data
			saveUserToCookie(this.user)
		},
		async create(name: string, surname: string, email: string, password: string) {
			const response = await AuthentificationService.create(name, surname, email, password)
			this.user = response.data
			saveUserToCookie(this.user)
		},
		removeToken() {
			this.user = { token: '', role: 'CLIENT', name: '', surname: '', email: '' }
			removeUserCookie()
		},
	},
	//comme du computed
	getters: {
		isAuthenticate: (state) => {
			return state.user.token != ''
		},
	},
})

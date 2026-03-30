import { AuthentificationService } from '@/service/AuthentificationService'
import { defineStore } from 'pinia'

export interface User {
	token: string
	role: string
	name: string
	surname: string
	email: string
}

const defaultUser = (): User => ({
	token: '',
	role: 'CLIENT',
	name: '',
	surname: '',
	email: '',
})

export const useAuthentificationStore = defineStore('authentification', {
	//comme le data
	state: () => ({
		user: defaultUser(),
	}),
	//comme les methodes
	actions: {
		async login(email: string, password: string) {
			const response = await AuthentificationService.login(email, password)
			this.user = response.data
		},
		async create(name: string, surname: string, email: string, password: string) {
			const response = await AuthentificationService.create(name, surname, email, password)
			this.user = response.data
		},
		removeToken() {
			this.user = defaultUser()
		},
	},
	//comme du computed
	getters: {
		isAuthenticate: (state) => {
			return state.user.token != ''
		},
	},
})

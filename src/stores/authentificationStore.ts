import { AuthentificationService } from '@/service/AuthentificationService'
import { defineStore } from 'pinia'
import { useCookies } from 'vue3-cookies'

export interface User {
	token: string
	role: string
	idUser: number
	idClient: number | null
	name: string
	surname: string
	email: string
}

const { cookies } = useCookies()

const COOKIE_KEY = 'artichaut_user'

function emptyUser(): User {
	return { token: '', role: 'CLIENT', idUser: 0, idClient: null, name: '', surname: '', email: '' }
}

function getUserFromCookie(): User {
	const data = cookies.get(COOKIE_KEY)
	if (data && typeof data === 'object') {
		const d = data as Record<string, unknown>
		return {
			token: (d.token as string) ?? '',
			role: (d.role as string) ?? 'CLIENT',
			idUser: typeof d.idUser === 'number' ? d.idUser : Number(d.idUser ?? 0),
			idClient:
				d.idClient === null || d.idClient === undefined
					? null
					: typeof d.idClient === 'number'
						? d.idClient
						: Number(d.idClient),
			name: (d.name as string) ?? (d.nameUser as string) ?? '',
			surname: (d.surname as string) ?? (d.surnameUser as string) ?? '',
			email: (d.email as string) ?? '',
		}
	}
	return emptyUser()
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
			const data = response.data
			this.user = {
				token: data.token,
				role: data.role,
				idUser: data.idUser ?? 0,
				idClient: data.idClient ?? null,
				name: data.nameUser ?? data.name ?? '',
				surname: data.surnameUser ?? data.surname ?? '',
				email: data.email ?? email,
			}
			saveUserToCookie(this.user)
		},
		async create(name: string, surname: string, email: string, password: string) {
			const response = await AuthentificationService.create(name, surname, email, password)
			const data = response.data
			this.user = {
				token: data.token,
				role: data.role,
				idUser: data.idUser ?? 0,
				idClient: data.idClient ?? null,
				name: data.nameUser ?? data.name ?? name,
				surname: data.surnameUser ?? data.surname ?? surname,
				email: data.email ?? email,
			}
			saveUserToCookie(this.user)
		},
		setUserInfo(name: string, surname: string, email: string) {
			this.user = { ...this.user, name, surname, email }
			saveUserToCookie(this.user)
		},
		setIdClient(idClient: number) {
			this.user = { ...this.user, idClient }
			saveUserToCookie(this.user)
		},
		removeToken() {
			this.user = emptyUser()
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

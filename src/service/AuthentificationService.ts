import apiClient from './ApiService'

export const AuthentificationService = {
	async login(email: string, password: string) {
		return await apiClient.post('/auth/login', { email, password })
	},
	async create(name: string, surname: string, email: string, password: string) {
		return await apiClient.post('/auth/signup', {
			nameUser: name,
			surnameUser: surname,
			emailUser: email,
			passwordUser: password,
		})
	},
}

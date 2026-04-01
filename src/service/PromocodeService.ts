import apiClient from './ApiService'

export const PromocodeService = {
	async getByName(name: string) {
		return await apiClient.get(`/promocodes/name/${name}`)
	},
}

import apiClient from './ApiService'

export const RoomsTypeService = {
	async getAll() {
		return await apiClient.get('/room-types')
	},
}

import apiClient from './ApiService'

export const RoomsTypeService = {
	async getAll() {
		return await apiClient.get('/room-types')
	},
	async getAvailability(beginDate: string, endDate: string) {
		return await apiClient.get('/bookings/availability', {
			params: { beginDate, endDate },
		})
	},
}

import apiClient from './ApiService'

export interface RoomOptionDto {
	id: number
	priceOption: number
	nameOption: string
	priceMode: string
	description: string
	imageUrl: string
}

export interface RoomTypeDto {
	idType: number
	typeName: string
	priceRoom: number
	capacityRoom: number
	sizeRoom: number
	imageUrl: string
	options: RoomOptionDto[]
}

export interface RoomTypePayload {
	typeName: string
	priceRoom: number
	capacityRoom: number
	sizeRoom: number
	imageUrl: string
}

export const RoomsTypeService = {
	async getAll() {
		return await apiClient.get<RoomTypeDto[]>('/room-types')
	},
	async create(payload: RoomTypePayload) {
		return await apiClient.post<RoomTypeDto>('/room-types', payload)
	},
	async update(id: number, payload: RoomTypePayload) {
		return await apiClient.put<RoomTypeDto>(`/room-types/${id}`, payload)
	},
	async deleteById(id: number) {
		return await apiClient.delete(`/room-types/${id}`)
	},
	async uploadImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)
		return await apiClient.post<{ imageUrl: string }>('/landing/images', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		})
	},
	async getAvailability(beginDate: string, endDate: string) {
		return await apiClient.get('/bookings/availability', {
			params: { beginDate, endDate },
		})
	},
}

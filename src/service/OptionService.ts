import apiClient from './ApiService'

export interface OptionDto {
	id: number
	nameOption: string
	priceOption: number
	priceMode: string
	description: string
	imageUrl: string
}

export interface OptionPayload {
	nameOption: string
	priceOption: number
	priceMode: string
	description: string
	imageUrl: string
}

export const PRICE_MODES = [
	{ value: 'PER_PERSON_PER_NIGHT', label: 'Par personne / nuit' },
	{ value: 'PER_NIGHT', label: 'Par nuit' },
	{ value: 'PER_WEEK', label: 'Par semaine' },
]

export const OptionService = {
	async getAll() {
		return await apiClient.get<OptionDto[]>('/options')
	},
	async create(payload: OptionPayload) {
		return await apiClient.post<OptionDto>('/options', payload)
	},
	async update(id: number, payload: OptionPayload) {
		return await apiClient.put<OptionDto>(`/options/${id}`, payload)
	},
	async deleteById(id: number) {
		return await apiClient.delete(`/options/${id}`)
	},
	async uploadImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)
		return await apiClient.post<{ imageUrl: string }>('/landing/images', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		})
	},
}

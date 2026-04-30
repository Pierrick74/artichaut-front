import apiClient from './ApiService'

export interface NewsDto {
	id: number
	newsTitle: string
	newsText: string
	eventDate: string
	publicationDate: string | null
	isPublished: boolean
	imageUrl: string
}

export interface NewsPayload {
	newsTitle: string
	newsText: string
	eventDate: string
	publicationDate: string | null
	isPublished: boolean
	imageUrl: string
}

export const NewsService = {
	async getAll() {
		return await apiClient.get<NewsDto[]>('/news')
	},
	async create(payload: NewsPayload) {
		return await apiClient.post<NewsDto>('/news', payload)
	},
	async update(id: number, payload: NewsPayload) {
		return await apiClient.put<NewsDto>(`/news/${id}`, payload)
	},
	async deleteById(id: number) {
		return await apiClient.delete(`/news/${id}`)
	},
	async uploadImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)
		return await apiClient.post<{ imageUrl: string }>('/landing/images', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		})
	},
}

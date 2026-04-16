import apiClient from './ApiService'

export interface NewsDto {
	id: number
	newsTitle: string
	newsText: string
	publicationDate: string | null
	isPublished: boolean
}

export const NewsService = {
	async getAll() {
		return await apiClient.get<NewsDto[]>('/news')
	},
}

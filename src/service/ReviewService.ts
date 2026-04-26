import apiClient from './ApiService'

export interface PublicReviewDto {
	id: number
	title: string
	text: string
	note: number
	createdAt: string
	displayName: string
}

export const ReviewService = {
	async getPublished(limit = 3) {
		return await apiClient.get<PublicReviewDto[]>('/reviews/published', { params: { limit } })
	},
}

import apiClient from './ApiService'
import type { LandingEditorialContent } from '@/stores/landingContentStore'

export const LandingContentService = {
	async get() {
		return await apiClient.get<LandingEditorialContent>('/landing/content')
	},
	async update(content: LandingEditorialContent) {
		return await apiClient.put<LandingEditorialContent>('/landing/content', content)
	},
	async uploadImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)
		return await apiClient.post<{ imageUrl: string }>('/landing/images', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		})
	},
}

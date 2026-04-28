import apiClient from './ApiService'

export interface DashboardDto {
	date: string
	totalRooms: number
	occupiedRooms: number
	freeRooms: number
	occupancyRate: number
	dailyRevenue: number
}

export const DashboardService = {
	async get() {
		return await apiClient.get<DashboardDto>('/dashboard')
	},
}

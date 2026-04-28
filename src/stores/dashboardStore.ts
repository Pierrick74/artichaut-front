import { defineStore } from 'pinia'
import { DashboardService } from '@/service/DashboardService'
import type { DashboardDto } from '@/service/DashboardService'

export const useDashboardStore = defineStore('dashboard', {
	state: () => ({
		data: null as DashboardDto | null,
		loading: false,
	}),
	actions: {
		async fetch() {
			this.loading = true
			try {
				const response = await DashboardService.get()
				this.data = response.data
			} finally {
				this.loading = false
			}
		},
	},
})

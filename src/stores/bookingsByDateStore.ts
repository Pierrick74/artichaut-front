import { defineStore } from 'pinia'
import { BookingService } from '@/service/BookingService'
import type { CreateBookingResponse } from '@/service/BookingService'

export const useBookingsByDateStore = defineStore('bookingsByDate', {
	state: () => ({
		bookings: [] as CreateBookingResponse[],
		loading: false,
	}),
	actions: {
		async fetchByDate(date: string) {
			this.loading = true
			try {
				const response = await BookingService.getByDate(date)
				this.bookings = response.data
			} finally {
				this.loading = false
			}
		},
	},
})

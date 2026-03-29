import { defineStore } from 'pinia'
import type { RoomType } from '@/stores/roomsTypeStore'

export interface RoomTypeAvailability {
	roomType: RoomType
	totalRooms: number
	availableRooms: number
}

export const useCartStore = defineStore('cart', {
	//TODO changer en "" , j'ai modifier ca pour les test en local
	state: () => ({
		beginDate: '2026-04-01' as string,
		endDate: '2026-04-05' as string,
		selectedRoomType: null as RoomTypeAvailability | null,
	}),
	getters: {
		hasDates(): boolean {
			return this.beginDate !== '' && this.endDate !== ''
		},
	},
	actions: {
		setDates(beginDate: string, endDate: string) {
			this.beginDate = beginDate
			this.endDate = endDate
		},
		selectRoom(room: RoomTypeAvailability) {
			this.selectedRoomType = room
		},
	},
})

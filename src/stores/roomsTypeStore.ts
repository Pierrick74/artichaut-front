import { RoomsTypeService } from '@/service/RoomsTypeService'
import { defineStore } from 'pinia'

export interface RoomType {
	idType: number
	typeName: string
	priceRoom: number
	capacityRoom: number
	sizeRoom: number
}

export const useRoomsTypeStore = defineStore('roomsType', {
	state: () => ({
		rooms: [] as RoomType[],
	}),
	actions: {
		async getAll() {
			const response = await RoomsTypeService.getAll()
			this.rooms = response.data
		},
	},
})

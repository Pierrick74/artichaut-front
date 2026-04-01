import { RoomsTypeService } from '@/service/RoomsTypeService'
import { defineStore } from 'pinia'
import type { RoomTypeAvailability } from '@/stores/cartStore'

export interface RoomOption {
	id: number
	priceOption: number
	nameOption: string
	priceMode: string
	description: string
	imageUrl: string
}

export interface RoomType {
	idType: number
	typeName: string
	priceRoom: number
	capacityRoom: number
	sizeRoom: number
	imageUrl: string
	options: RoomOption[]
}

export interface OptionType {
	id: number
	priceOption: number
	nameOption: string
	priceMode: string
	quantity: number
	description: string
	imageUrl: string
}

export const useRoomsTypeStore = defineStore('roomsType', {
	persist: true,
	state: () => ({
		rooms: [] as RoomType[],
		availabilities: [] as RoomTypeAvailability[],
	}),
	actions: {
		async getAll() {
			const response = await RoomsTypeService.getAll()
			this.rooms = response.data
		},
		reset() {
			this.rooms = []
			this.availabilities = []
		},
		async getAvailability(beginDate: string, endDate: string) {
			const response = await RoomsTypeService.getAvailability(beginDate, endDate)
			this.availabilities = response.data
		},
	},
})

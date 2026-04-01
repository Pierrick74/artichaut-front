import { defineStore } from 'pinia'
import type { RoomType, OptionType } from '@/stores/roomsTypeStore'
import { calculateNights } from '@/plugins/dateUtils'
import { calculateOptionTotal } from '@/plugins/priceUtils'
import { calculateNights } from '@/plugins/dateUtils'
import { calculateOptionTotal } from '@/plugins/priceUtils'

export interface RoomTypeAvailability {
	roomType: RoomType
	totalRooms: number
	availableRooms: number
}

export interface Promocode {
	id: number
	name: string
	reduction: number
	startDate: string
	endDate: string
}

export const useCartStore = defineStore('cart', {
	persist: true,
	state: () => ({
		beginDate: '' as string,
		endDate: '' as string,
		beginDate: '' as string,
		endDate: '' as string,
		nombrePersonnes: 1,
		selectedRoomType: null as RoomTypeAvailability | null,
		selectedOptions: [] as OptionType[],
		promocode: null as Promocode | null,
	}),
	getters: {
		hasDates(): boolean {
			return this.beginDate !== '' && this.endDate !== ''
		},
		hasSelectedRoomType(): boolean {
			return this.selectedRoomType !== null
		},
		getTotalOption(): number {
			const nights = calculateNights(this.beginDate, this.endDate)
			return this.selectedOptions.reduce((sum, opt) => sum + calculateOptionTotal(opt, nights), 0)
		},
		getTotalBeforePromo(): number {
			return (this.selectedRoomType?.roomType.priceRoom ?? 0) + this.getTotalOption
		},
		getDiscount(): number {
			if (!this.promocode) return 0
			return Math.round(this.getTotalBeforePromo * this.promocode.reduction) / 100
		},
		getTotal(): number {
			return this.getTotalBeforePromo - this.getDiscount
		},
	},
	actions: {
		setDates(beginDate: string, endDate: string) {
			this.beginDate = beginDate
			this.endDate = endDate
		},
		setNombrePersonnes(nombre: number) {
			this.nombrePersonnes = nombre
		},
		selectRoom(room: RoomTypeAvailability) {
			this.selectedRoomType = room
		},
		setOptions(options: OptionType[]) {
			this.selectedOptions = options
		},
		setPromocode(promocode: Promocode) {
			this.promocode = promocode
		},
		clearPromocode() {
			this.promocode = null
		},
		reset() {
			//TODO changer en '' quand selection-date sera implémentée
			this.beginDate = '2026-04-01'
			this.endDate = '2026-04-05'
			this.nombrePersonnes = 1
			this.selectedRoomType = null
			this.selectedOptions = []
			this.promocode = null
		},
		toggleOption(option: OptionType) {
			const index = this.selectedOptions.findIndex((o) => o.id === option.id)
			if (index === -1) {
				this.selectedOptions.push(option)
			} else {
				this.selectedOptions.splice(index, 1)
			}
		},
		setOption(option: OptionType) {
			const index = this.selectedOptions.findIndex((o) => o.id === option.id)
			if (option.quantity <= 0) {
				if (index !== -1) this.selectedOptions.splice(index, 1)
			} else if (index === -1) {
				this.selectedOptions.push(option)
			} else {
				this.selectedOptions[index] = option
			}
		},
		removeOption(option: OptionType) {
			const index = this.selectedOptions.findIndex((o) => o.id === option.id)
			if (index !== -1) this.selectedOptions.splice(index, 1)
		},
		setOption(option: OptionType) {
			const index = this.selectedOptions.findIndex((o) => o.id === option.id)
			if (option.quantity <= 0) {
				if (index !== -1) this.selectedOptions.splice(index, 1)
			} else if (index === -1) {
				this.selectedOptions.push(option)
			} else {
				this.selectedOptions[index] = option
			}
		},
		removeOption(option: OptionType) {
			const index = this.selectedOptions.findIndex((o) => o.id === option.id)
			if (index !== -1) this.selectedOptions.splice(index, 1)
		},
	},
})

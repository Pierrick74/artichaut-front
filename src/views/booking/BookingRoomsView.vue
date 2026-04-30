<script lang="ts">
import RoomCard from '@/components/booking/RoomCard.vue'
import { useRoomsTypeStore } from '@/stores/roomsTypeStore'
import { useCartStore, type RoomTypeAvailability } from '@/stores/cartStore'
import router from '@/router'

export default {
	name: 'BookingRoomsView',
	components: { RoomCard },
	setup() {
		const roomsTypeStore = useRoomsTypeStore()
		const cartStore = useCartStore()
		return { roomsTypeStore, cartStore }
	},
	async created() {
		if (!this.cartStore.hasDates) {
			router.push({ name: 'selection-date' })
			return
		}
		await this.roomsTypeStore.getAvailability(this.cartStore.beginDate, this.cartStore.endDate)
	},
	computed: {
		sortedAvailabilities() {
			return [...this.roomsTypeStore.availabilities]
				.filter((a) => a.roomType != null)
				.sort((a, b) => b.availableRooms - a.availableRooms)
		},
	},
	methods: {
		selectRoom(availability: RoomTypeAvailability) {
			this.cartStore.selectRoom(availability)
			router.push({ name: 'selection-option-chambre' })
		},
	},
}
</script>

<template>
	<div class="flex max-w-5xl justify-center">
		<div class="flex w-full flex-col gap-6" data-testid="room-list">
			<h1 class="text-brand-primary text-3xl font-semibold tracking-tight">
				Sélectionner votre chambre
			</h1>
			<RoomCard
				v-for="availability in sortedAvailabilities"
				:key="availability.roomType.idType"
				:roomType="availability.roomType"
				:availableCount="availability.availableRooms"
				:active="availability.availableRooms > 0"
				@select="selectRoom(availability)"
			/>
		</div>
	</div>
</template>

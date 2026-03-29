<script lang="ts">
import RoomCard from '@/components/booking/RoomCard.vue'
import { useRoomsTypeStore } from '@/stores/roomsTypeStore'
import { useCartStore } from '@/stores/cartStore'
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
		availabilities() {
			return this.roomsTypeStore.availabilities
		},
	},
	methods: {
		selectRoom(availability: any) {
			this.cartStore.selectRoom(availability)
			router.push({ name: 'selection-option-chambre' })
		},
	},
}
</script>

<template>
	<div class="flex justify-center">
		<div class="flex w-full flex-col gap-6">
			<h1 class="text-brand-primary text-4xl">Sélectionner votre chambre</h1>
			<div v-for="availability in availabilities" :key="availability.roomType.idType">
				<RoomCard
					v-if="availability.availableRooms > 0"
					:roomType="availability.roomType"
					@select="selectRoom(availability)"
				/>
				<div
					v-else
					class="border-brand-secondary bg-brand-fond mx-3 flex w-full flex-col items-center gap-3 rounded-lg border p-4 opacity-50 md:w-md"
				>
					<p class="text-brand-primary text-lg font-bold">{{ availability.roomType.typeName }}</p>
					<p class="text-gray-500">Aucune chambre disponible pour ces dates</p>
				</div>
			</div>
		</div>
	</div>
</template>

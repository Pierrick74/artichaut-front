<script lang="ts">
import RoomCard from '@/components/booking/RoomCard.vue'
import { useRoomsTypeStore } from '@/stores/roomsTypeStore'

export default {
	name: 'BookingRoomsView',
	components: { RoomCard },
	setup() {
		const roomsTypeStore = useRoomsTypeStore()
		return { roomsTypeStore }
	},
	async created() {
		await this.roomsTypeStore.getAll()
	},
	computed: {
		rooms() {
			return this.roomsTypeStore.rooms
		},
	},
}
</script>

<template>
	<div class="flex justify-center">
		<div class="flex w-full flex-col gap-6">
			<h1 class="text-brand-primary text-4xl">Sélectionner votre chambre</h1>
			<RoomCard v-for="room in rooms" :key="room.idType" :roomType="room" />
		</div>
	</div>
</template>

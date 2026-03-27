<script lang="ts">
import RoomCard from '@/components/booking/RoomCard.vue'
import type { RoomType } from '@/stores/roomsTypeStore'

export default {
	name: 'BookingRoomsView',
	components: { RoomCard },
	data() {
		return {
			mockRoomType: {
				idType: 1,
				typeName: 'Chambre Deluxe',
				priceRoom: 120,
				capacityRoom: 3,
				sizeRoom: 35,
			} as RoomType,
		}
	},
}
</script>

<template>
	<div class="flex justify-center">
		<div class="flex w-full flex-col gap-6">
			<h1>TestBooking</h1>
			<RoomCard :roomType="mockRoomType" />
		</div>
	</div>
</template>

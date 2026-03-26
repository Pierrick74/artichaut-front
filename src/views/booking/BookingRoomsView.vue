<script lang="ts">
import BookingSummaryToolbarre from '@/components/booking/BookingSummaryToolbarre.vue'

export default {
	name: 'BookingRoomsView',
	components: { BookingSummaryToolbarre },
}
</script>

<template>
	<div class="flex justify-center">
		<div class="flex flex-col gap-6 w-full">
			<h1>TestBooking</h1>
			<BookingSummaryToolbarre />
		</div>
	</div>
</template>

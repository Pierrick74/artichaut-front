<script lang="ts">
export default {
	props: {
		booking: {
			type: Object as () => {
				id: number
				clientName: string
				roomId: number
				personCount: number
				beginDate: string
				endDate: string
				bookingPrice: number
				paymentStatus: string
			},
			required: true,
		},
	},
}
</script>

<template>
	<div class="flex- w-full max-w-sm rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
		<div class="flex items-center justify-between">
			<div class="flex flex-col gap-1">
				<span class="text-sm font-medium text-neutral-700"
					>Réservation #{{ booking.id }} - {{ booking.clientName }}</span
				>
				<span class="text-xs text-neutral-500"
					>Chambre {{ booking.roomId }} — {{ booking.personCount }} pers.</span
				>
				<span class="text-xs text-neutral-500"
					>{{ booking.beginDate }} → {{ booking.endDate }}</span
				>
			</div>
			<div class="flex flex-col items-end gap-1">
				<span class="text-sm font-semibold text-neutral-700">{{ booking.bookingPrice }} €</span>
				<span class="text-xs text-neutral-400">{{ booking.paymentStatus }}</span>
			</div>
		</div>
	</div>
</template>

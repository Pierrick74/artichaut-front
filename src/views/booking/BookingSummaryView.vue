<script lang="ts">
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/stores/cartStore'
import { useCheckoutStore } from '@/stores/bookingStore'
import { useRoomsTypeStore } from '@/stores/roomsTypeStore'

export default {
	components: { BookingSummaryCard, Button },
	setup() {
		const cartStore = useCartStore()
		const bookingStore = useCheckoutStore()
		const roomsTypeStore = useRoomsTypeStore()
		return { cartStore, bookingStore, roomsTypeStore }
	},
	methods: {
		pushToHome() {
			this.cartStore.reset()
			this.bookingStore.reset()
			this.roomsTypeStore.reset()
			router.push('/')
		},
	},
}
</script>

<template>
	<div class="flex w-full max-w-lg flex-col items-center gap-6 px-4 pt-2 pb-8">
		<div class="w-full">
			<BookingSummaryCard :is-validate="true" />
		</div>

		<Button
			class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto lg:px-10"
			@click="pushToHome"
			>Retour</Button
		>
	</div>
</template>

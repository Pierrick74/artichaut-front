<script lang="ts">
import BookingSummaryToolbar from '@/components/booking/BookingSummaryToolbar.vue'
import BookingRoomPriceToolbar from '@/components/booking/BookingRoomPriceToolbar.vue'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import Footer from '@/components/layout/Footer.vue'
import { useCartStore } from '@/stores/cartStore'

export default {
	name: 'BookingLayout',
	components: { BookingSummaryToolbar, Footer, BookingRoomPriceToolbar },
	setup() {
		const cartStore = useCartStore()
		return { cartStore }
	},
	data() {
		return { logoArtichaut }
	},
	computed: {
		showSummaryToolbar() {
			return (
				this.$route.path === '/booking/selection-chambre' ||
				this.$route.path === '/booking/selection-option-chambre'
			)
		},
	},
}
</script>

<template>
	<div class="bg-brand-fond flex min-h-screen flex-col items-center">
		<div class="flex w-full max-w-5xl flex-col items-center gap-6 p-6">
			<div class="flex items-center gap-3">
				<img
					:src="logoArtichaut"
					alt="Logo Hotel Artichaut"
					class="h-5 w-5 rounded-full object-cover md:h-10 md:w-10"
				/>
				<h1 class="text-brand-primary text-xl font-bold md:text-5xl">Hotel Artichaut</h1>
			</div>
			<span class="flex flex-col gap-2 lg:w-full lg:flex-row lg:justify-around">
				<BookingSummaryToolbar v-if="showSummaryToolbar" />
				<BookingRoomPriceToolbar v-if="$route.path === '/booking/selection-option-chambre'" />
			</span>
			<router-view />
			<Footer />
		</div>
	</div>
</template>

<script lang="ts">
import BookingSummaryToolbar from '@/components/booking/BookingSummaryToolbar.vue'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'
import Footer from '@/components/layout/Footer.vue'
import { useCartStore } from '@/stores/cartStore'
import Navbar from '@/components/layout/navbar.vue'

export default {
	name: 'BookingLayout',
	components: { BookingSummaryToolbar, Footer, Navbar },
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
	<div class="bg-brand-fond flex flex-col items-center">
		<Navbar />
		<div class="flex w-full flex-col items-center gap-6 p-6">
			<span class="flex flex-col gap-2 lg:w-full lg:flex-row lg:justify-around">
				<BookingSummaryToolbar v-if="showSummaryToolbar" />
			</span>
			<router-view />
		</div>
		<Footer />
	</div>
</template>

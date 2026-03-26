<script lang="ts">
import BookingSummaryToolbarre from '@/components/booking/BookingSummaryToolbarre.vue'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import Footer from '@/components/layout/Footer.vue'

export default {
	name: 'BookingLayout',
	components: { BookingSummaryToolbarre, Footer },
	data() {
		return { logoArtichaut }
	},
}
</script>

<template>
	<div class="flex min-h-screen flex-col items-center">
		<div class="flex w-full max-w-5xl flex-col items-center gap-6 p-6">
			<div class="flex items-center gap-3">
				<img
					:src="logoArtichaut"
					alt="Logo Hotel Artichaut"
					class="h-5 w-5 rounded-full object-cover md:h-10 md:w-10"
				/>
				<h1 class="text-brand-primary text-xl font-bold md:text-5xl">Hotel Artichaut</h1>
			</div>
			<BookingSummaryToolbarre />
			<router-view />
			<Footer />
		</div>
	</div>
</template>

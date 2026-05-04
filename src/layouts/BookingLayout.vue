<script lang="ts">
import { defineAsyncComponent } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'

export default {
	name: 'BookingLayout',
	components: {
		// Lazy loading pour chaque composant
		Navbar: defineAsyncComponent(() => import('@/components/layout/navbar.vue')),
		Footer: defineAsyncComponent(() => import('@/components/layout/Footer.vue')),
		BookingSummaryToolbar: defineAsyncComponent(
			() => import('@/components/booking/BookingSummaryToolbar.vue'),
		),
	},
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
		<Suspense>
			<template #default>
				<Navbar />
			</template>
			<template #fallback>
				<div class="h-16"></div>
			</template>
		</Suspense>
		<div class="flex w-full flex-col items-center gap-6 p-6">
			<span class="flex flex-col gap-2 lg:w-full lg:flex-row lg:justify-around">
				<BookingSummaryToolbar v-if="showSummaryToolbar" />
			</span>
			<router-view v-slot="{ Component }">
				<Suspense>
					<template #default>
						<component :is="Component" />
					</template>
					<template #fallback>
						<div>Chargement...</div>
					</template>
				</Suspense>
			</router-view>
		</div>
		<Suspense>
			<template #default>
				<Footer />
			</template>
			<template #fallback>
				<div class="h-24"></div>
			</template>
		</Suspense>
	</div>
</template>

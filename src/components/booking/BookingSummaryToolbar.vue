<script lang="ts">
import { Calendar, Users, House } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cartStore'

export default {
	components: { Calendar, Users, House },
	setup() {
		const store = useCartStore()
		return { store }
	},
	computed: {
		firstDate(): string {
			if (!this.store.beginDate) return '—'
			return new Date(this.store.beginDate + 'T00:00:00').toLocaleDateString('fr-FR', {
				day: 'numeric',
				month: 'long',
			})
		},
		lastDate(): string {
			if (!this.store.endDate) return '—'
			return new Date(this.store.endDate + 'T00:00:00').toLocaleDateString('fr-FR', {
				day: 'numeric',
				month: 'long',
			})
		},
		numberClient(): number {
			return this.store.nombrePersonnes
		},
		numberNight(): number {
			if (!this.store.beginDate || !this.store.endDate) return 0
			return this.$calculateNights(this.store.beginDate, this.store.endDate)
		},
	},
}
</script>

<template>
	<div
		class="border-brand-secondary mx-3 flex w-full max-w-md flex-col items-center rounded-lg border px-4 py-2 md:mx-0 md:flex-row"
	>
		<div class="flex flex-1 flex-row items-center justify-center gap-2">
			<Calendar class="text-brand-secondary h-4 w-4 shrink-0" />
			<p class="text-brand-primary text-sm">{{ firstDate }}</p>
			<span class="text-brand-light mx-1">|</span>
			<Calendar class="text-brand-secondary h-4 w-4 shrink-0" />
			<p class="text-brand-primary text-sm">{{ lastDate }}</p>
		</div>
		<span class="text-brand-light mx-3 hidden h-5 w-px bg-current md:block"></span>
		<div class="flex flex-row items-center justify-center gap-4 md:gap-6">
			<span class="flex items-center gap-1.5">
				<Users class="text-brand-secondary h-4 w-4" />
				<p class="text-brand-primary text-sm">{{ numberClient }}</p>
			</span>
			<span class="text-brand-light">|</span>
			<span class="flex items-center gap-1.5">
				<House class="text-brand-secondary h-4 w-4" />
				<p class="text-brand-primary text-sm">
					{{ numberNight }} nuit{{ numberNight > 1 ? 's' : '' }}
				</p>
			</span>
		</div>
	</div>
</template>

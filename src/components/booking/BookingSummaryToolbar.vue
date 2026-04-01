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
		class="border-brand-secondary mx-3 flex w-full max-w-md flex-col gap-3 rounded-lg border p-2 md:mx-0 md:flex-row md:px-5"
	>
		<div class="flex flex-row justify-center gap-3">
			<Calendar />
			<p class="text-brand-primary">{{ firstDate }}</p>
			<Calendar />
			<p class="text-brand-primary">{{ lastDate }}</p>
		</div>
		<div class="flex flex-row place-content-around gap-3 md:flex-1 md:justify-center md:gap-12">
			<span class="flex gap-2">
				<Users />
				<p class="text-brand-primary">{{ numberClient }}</p>
			</span>
			<span class="flex gap-2">
				<House />
				<p class="text-brand-primary">{{ numberNight }}</p>
			</span>
		</div>
	</div>
</template>

<script lang="ts">
import { Calendar, Users, House } from 'lucide-vue-next'
import { bookingInfoStore } from '@/stores/bookingInfoStore'

export default {
	components: { Calendar, Users, House },
	setup() {
		const store = bookingInfoStore()
		return { store }
	},
	computed: {
		firstDate(): string {
			if (!this.store.dateDebut) return '—'
			return this.store.dateDebut.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
		},
		lastDate(): string {
			if (!this.store.dateFin) return '—'
			return this.store.dateFin.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
		},
		numberClient(): number {
			return this.store.nombrePersonnes
		},
		numberNight(): number {
			if (!this.store.dateDebut || !this.store.dateFin) return 0
			const diff = this.store.dateFin.getTime() - this.store.dateDebut.getTime()
			return Math.round(diff / (1000 * 60 * 60 * 24))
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

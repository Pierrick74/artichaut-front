<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import { useDashboardStore } from '@/stores/dashboardStore'
import StatCard from '@/components/dashboard/StatCard.vue'

export default {
	components: { StatCard },
	setup() {
		return {
			store: useAuthentificationStore(),
			dashboardStore: useDashboardStore(),
		}
	},
	computed: {
		name() {
			return this.store.user.name
		},
		surname() {
			return this.store.user.surname
		},
		stats() {
			const d = this.dashboardStore.data
			if (!d) {
				return [
					{ label: 'Chambres libres', value: '—' },
					{ label: "Taux d'occupation", value: '—' },
					{ label: 'Recettes du jour', value: '—' },
					{ label: 'Total chambres', value: '—' },
				]
			}
			return [
				{ label: 'Chambres libres', value: String(d.freeRooms) },
				{ label: "Taux d'occupation", value: `${d.occupancyRate} %` },
				{ label: 'Recettes du jour', value: `${d.dailyRevenue.toLocaleString('fr-FR')} €` },
				{ label: 'Total chambres', value: String(d.totalRooms) },
			]
		},
	},
	async mounted() {
		await this.dashboardStore.fetch()
	},
}
</script>

<template>
	<div class="flex w-full flex-col gap-8">
		<header>
			<h1 class="text-brand-primary text-2xl font-bold">Backoffice</h1>
			<p class="mt-1 text-sm text-neutral-500">Bonjour, {{ name }} {{ surname }}</p>
		</header>

		<!-- Cartes stats -->
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5">
			<StatCard v-for="stat in stats" :key="stat.label" :label="stat.label" :value="stat.value" />
		</div>

		<!-- Arrivées du jour -->
		<section class="flex flex-col gap-3">
			<h2 class="text-base font-semibold text-neutral-700">Arrivées du jour</h2>
			<div class="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
				<p class="text-sm text-neutral-400 italic">Aucune arrivée prévue aujourd'hui.</p>
			</div>
		</section>
	</div>
</template>

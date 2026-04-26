<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'

export default {
	setup() {
		return { store: useAuthentificationStore() }
	},
	computed: {
		name() {
			return this.store.user.name
		},
		surname() {
			return this.store.user.surname
		},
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
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			<div class="flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
				<div class="flex flex-col gap-1">
					<span class="text-xs font-medium uppercase tracking-wide text-neutral-400">Chambres libres</span>
					<span class="text-brand-primary text-2xl font-bold">—</span>
				</div>
			</div>
			<div class="flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
				<div class="flex flex-col gap-1">
					<span class="text-xs font-medium uppercase tracking-wide text-neutral-400">Taux d'occupation</span>
					<span class="text-brand-primary text-2xl font-bold">—</span>
				</div>
			</div>
			<div class="flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
				<div class="flex flex-col gap-1">
					<span class="text-xs font-medium uppercase tracking-wide text-neutral-400">Recettes du jour</span>
					<span class="text-brand-primary text-2xl font-bold">—</span>
				</div>
			</div>
		</div>

		<!-- Arrivées du jour -->
		<section class="flex flex-col gap-3">
			<h2 class="text-base font-semibold text-neutral-700">Arrivées du jour</h2>
			<div class="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
				<p class="text-sm italic text-neutral-400">Aucune arrivée prévue aujourd'hui.</p>
			</div>
		</section>
	</div>
</template>

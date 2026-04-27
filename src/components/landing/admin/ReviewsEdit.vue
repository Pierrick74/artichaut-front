<script lang="ts">
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'

export default {
	components: { UiInput, UiLabel },
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	computed: {
		reviews() {
			return this.landingStore.editorial.reviews
		},
		items() {
			return this.landingStore.reviewItems
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-neutral-600">
			Les avis sont synchronisés automatiquement depuis les clients (avis publiés). Seul le
			sur-titre est éditable ici.
		</p>
		<div class="flex flex-col gap-2">
			<UiLabel>Sur-titre</UiLabel>
			<UiInput v-model="reviews.kicker" />
		</div>
		<div class="flex flex-col gap-2 text-sm text-neutral-700">
			<span class="font-semibold">Aperçu ({{ items.length }} avis affichés)</span>
			<ul class="flex flex-col gap-1">
				<li v-for="(r, i) in items" :key="i" class="truncate">
					« {{ r.title }} » — {{ r.name }} ({{ r.rating }}/5)
				</li>
				<li v-if="!items.length" class="text-neutral-500 italic">Aucun avis publié.</li>
			</ul>
		</div>
	</div>
</template>
